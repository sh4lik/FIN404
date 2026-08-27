import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./db";

describe("local email/password auth helpers", () => {
  it("hashes credentials with a unique salted value and verifies the original password", () => {
    const first = hashPassword("founder123");
    const second = hashPassword("founder123");

    expect(first).not.toBe("founder123");
    expect(first).not.toBe(second);
    expect(verifyPassword("founder123", first)).toBe(true);
    expect(verifyPassword("wrong-password", first)).toBe(false);
  });

  it("rejects malformed stored password values", () => {
    expect(verifyPassword("founder123", "not-a-valid-hash")).toBe(false);
    expect(verifyPassword("founder123", "salt:")).toBe(false);
  });
});
