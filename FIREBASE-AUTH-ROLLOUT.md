# Firebase authentication preview

This branch uses the existing Void Reformer Auth Firebase project. Authentication is opt-in per deployment (APP_AUTH_MODE=firebase). All tool APIs remain public and sign-in is optional. No account-specific storage, entitlements, saved history or extra features are introduced. Sign-in uses a short-lived, secure HttpOnly cookie and server-verified Firebase Google identity. No tokens are stored in localStorage. Missing/invalid credentials fail closed for protected routes.

Configure exact preview origin on the Firebase authorized-domain list and the four preview environment variables in .env.example. Never add a wildcard domain. Verify guest behavior, real Google sign-in, logout, invalid token rejection, and tool functionality both signed in and signed out before asking for production approval. No production or launch schedule changes are part of this branch.
