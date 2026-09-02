import { v2 as cloudinary } from 'cloudinary';

/**
 * Server-only Cloudinary setup — used instead of Firebase Storage so photo
 * and video uploads stay on a genuinely free plan (no billing card
 * required). Firestore (text data) still runs through Firebase, which
 * stays on the free Spark plan.
 *
 * This file must never be imported from a Client Component.
 */

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

export const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
}

export { cloudinary };
