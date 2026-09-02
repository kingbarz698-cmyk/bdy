import { NextRequest, NextResponse } from 'next/server';
import { cloudinary, isCloudinaryConfigured } from '@/lib/cloudinary';

export const dynamic = 'force-dynamic';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg'];

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100MB (Cloudinary free plan limit)

export async function POST(req: NextRequest) {
  if (!isCloudinaryConfigured) {
    return NextResponse.json(
      { error: 'Cloudinary belum dikonfigurasi. Isi dulu .env.local sesuai SETUP-FIREBASE.md.' },
      { status: 503 }
    );
  }

  const formData = await req.formData();
  const file = formData.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Tidak ada file yang dikirim.' }, { status: 400 });
  }

  const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

  if (!isImage && !isVideo) {
    return NextResponse.json(
      {
        error: `Tipe file "${file.type}" tidak didukung. Gunakan JPG/PNG/WEBP/GIF untuk foto, atau MP4/WEBM/MOV untuk video.`,
      },
      { status: 400 }
    );
  }

  const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    return NextResponse.json(
      {
        error: isVideo
          ? 'Ukuran video maksimal 100MB. Kalau file kamu lebih besar, kompres dulu atau pakai link video eksternal (YouTube/Google Drive) di kolom "URL Video".'
          : 'Ukuran foto maksimal 10MB.',
      },
      { status: 400 }
    );
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    const dataUri = `data:${file.type};base64,${base64}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: isVideo ? 'bebe-birthday/videos' : 'bebe-birthday/uploads',
      resource_type: isVideo ? 'video' : 'image',
    });

    return NextResponse.json({ url: result.secure_url, type: isVideo ? 'video' : 'image' });
  } catch (err) {
    console.error('[admin/upload] Cloudinary upload failed:', err);
    return NextResponse.json({ error: 'Upload ke Cloudinary gagal, coba lagi.' }, { status: 500 });
  }
}
