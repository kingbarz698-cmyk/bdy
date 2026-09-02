import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

/**
 * Server-only Firebase Admin SDK setup — Firestore only.
 *
 * Photo/video files are handled by Cloudinary (see lib/cloudinary.ts)
 * instead of Firebase Storage, because Firebase Storage now requires the
 * paid Blaze plan (a billing card on file) even for free-tier usage.
 * Firestore itself stays on the free Spark plan — no card needed.
 *
 * IMPORTANT: this file must never be imported from a Client Component
 * ('use client'). It reads secret credentials from environment variables
 * that are NOT prefixed with NEXT_PUBLIC_, so they are only ever available
 * on the server (Route Handlers, Server Components, Server Actions).
 *
 * If the credentials are not set yet, `isFirebaseConfigured` is false and
 * the rest of the app (lib/content.ts) falls back to the built-in hardcoded
 * content instead of throwing — so the site keeps working before you
 * finish the Firebase setup.
 */

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
// Private keys are usually stored with literal "\n" in .env files — convert
// them back into real newlines.
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

const hasEnvVars = Boolean(projectId && clientEmail && privateKey);

let app: App | undefined;
let db: Firestore | undefined;
let initError: unknown;

if (hasEnvVars) {
  try {
    app =
      getApps()[0] ??
      initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
    db = getFirestore(app);
  } catch (err) {
    // Never let a bad/malformed credential crash the whole server — log it
    // and fall back to "not configured" so the rest of the app keeps working.
    initError = err;
    console.error(
      '[firebaseAdmin] Failed to initialize Firebase Admin SDK. Double-check ' +
        'FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY in .env.local ' +
        '(the private key must keep its quotes and \\n exactly as copied from the JSON file).',
      err
    );
  }
}

export const isFirebaseConfigured = Boolean(db) && !initError;
export const adminDb = db;
