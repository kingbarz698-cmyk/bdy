import { NextResponse } from 'next/server';
import {
  getSettings,
  getMemories,
  getThings,
  getLittleThings,
  getGallery,
  getMoodboard,
} from '@/lib/content';
import { isFirebaseConfigured } from '@/lib/firebaseAdmin';

// Always fetch fresh data — this is an admin tool, never cache it.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [settings, memories, things, littleThings, gallery, moodboard] = await Promise.all([
      getSettings(),
      getMemories(),
      getThings(),
      getLittleThings(),
      getGallery(),
      getMoodboard(),
    ]);

    return NextResponse.json({
      firebaseConfigured: isFirebaseConfigured,
      settings,
      memories,
      things,
      littleThings,
      gallery,
      moodboard,
    });
  } catch (err) {
    console.error('[api/admin/content] Failed to load content:', err);
    return NextResponse.json(
      { error: 'Gagal memuat konten. Cek terminal server untuk detail error.' },
      { status: 500 }
    );
  }
}
