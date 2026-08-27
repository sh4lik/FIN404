import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createLocalAccount, getLocalAccountByEmail, hashPassword, verifyPassword } from "./db";
import { ENV } from "./_core/env";
import { sdk } from "./_core/sdk";
import type { TrpcContext } from "./_core/context";
import { TRPCError } from "@trpc/server";
import { matchSchemes, schemeCatalog } from "./schemes";
import { z } from "zod";

const assessmentInput = z.object({
  founderCategory: z.string().min(1),
  businessStage: z.string().min(1),
  sector: z.string().min(1),
  locationType: z.string().min(1),
  fundingAmount: z.number().nonnegative(),
  annualTurnover: z.string().min(1),
  registrationStatus: z.string().min(1),
  primaryUse: z.string().min(1),
});

const credentialsInput = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(6).max(200),
});

const loginInput = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(6).max(200),
});

async function issueLocalSession(ctx: TrpcContext, account: { id: number; name: string }) {
  const sessionToken = await sdk.signSession({
    openId: `local_${account.id}`,
    appId: ENV.appId,
    name: account.name,
  });
  const cookieOptions = getSessionCookieOptions(ctx.req);
  ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
  return { id: account.id, name: account.name };
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    signUp: publicProcedure.input(credentialsInput).mutation(async ({ ctx, input }) => {
      const existing = await getLocalAccountByEmail(input.email);
      if (existing) {
        throw new TRPCError({ code: "CONFLICT", message: "An account with this email already exists. Try Login instead." });
      }

      const account = await createLocalAccount({
        name: input.name,
        email: input.email,
        passwordHash: hashPassword(input.password),
      });
      if (!account) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "We could not create your account. Please try again." });
      }
      return issueLocalSession(ctx, account);
    }),
    login: publicProcedure.input(loginInput).mutation(async ({ ctx, input }) => {
      const account = await getLocalAccountByEmail(input.email);
      if (!account || !verifyPassword(input.password, account.passwordHash)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Email or password is incorrect." });
      }
      return issueLocalSession(ctx, account);
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  schemes: router({
    catalog: publicProcedure.query(() => schemeCatalog),
    match: publicProcedure.input(assessmentInput).mutation(({ input }) => matchSchemes(input)),
  }),
});

export type AppRouter = typeof appRouter;
