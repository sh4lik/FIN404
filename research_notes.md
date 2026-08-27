# Scheme research notes

- Startup India Seed Fund Scheme official FAQ: supports DPIIT-recognized startups; the scheme is intended for early-stage validation, prototype development, product trials, and market entry. Catalog copy uses up to ₹20 lakh grant support for validation/prototype/trials and up to ₹50 lakh for later commercialization support, presented as a concise product summary rather than a legal eligibility determination.
- CGTMSE official Credit Facilities & Parameters page: eligible fund and non-fund credit facilities up to ₹10 crore per borrower may be covered when extended by eligible member lending institutions without collateral security or third-party guarantee; CGTMSE risk cover is capped at 75% of the amount in default (up to ₹7.5 crore in the cited example).
- Earlier search results from official / government-linked sources: PMMY loan ceiling was enhanced to ₹20 lakh in October 2024; PMEGP is administered through KVIC and commonly described with 15%–35% margin money subsidy, with higher subsidy in rural locations; Stand-Up India supports bank loans between ₹10 lakh and ₹1 crore for women and SC/ST borrowers; PM Vishwakarma includes a ₹15,000 toolkit incentive plus collateral-free credit support starting at ₹1 lakh.

Implementation note: the app will label scheme data as a mock discovery catalog and include a disclaimer that users should confirm current terms with the official scheme portal before applying.

## Browser verification notes

The fin404 authentication form accepts a populated name, email, and six-character password and routes to `/assessment`; the shared top navigation remains visible and the assessment fields render with the requested default values and labels. The assessment submit control is below the first viewport at desktop height, so verification continues with one page scroll before submission.

During the first results-page retry, the preview briefly returned a rate-limit page after repeated development requests. The app code now guards the matcher call with a ref so a results mount can only request once; the next verification should be done after the preview cools down.

## Backend auth verification

A new unique email/password submission now completes the backend sign-up mutation and routes into `/assessment` with the founder greeting and saved default questionnaire state. The browser no longer relies on the earlier sessionStorage-only pseudo-auth path for account creation.

## Final flow verification

After backend sign-up, the saved assessment submission resolves to the results dashboard with two personalized cards for the default IT/deep-tech prototype snapshot: Startup India Seed Fund Scheme (99% match) and Pradhan Mantri MUDRA Yojana (94% match). The cards expose funding ceilings, support details, official links, and expandable detail panels.
