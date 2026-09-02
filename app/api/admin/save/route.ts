import { NextRequest, NextResponse } from 'next/server';
import { adminDb, isFirebaseConfigured } from '@/lib/firebaseAdmin';

export const dynamic = 'force-dynamic';

const VALID_TYPES = ['settings', 'memories', 'things', 'littleThings', 'gallery', 'moodboard'] as const;
type ContentType = (typeof VALID_TYPES)[number];

export async function POST(req: NextRequest) {
  if (!isFirebaseConfigured || !adminDb) {
    return NextResponse.json(
      { error: 'Firebase belum dikonfigurasi. Isi dulu .env.local sesuai SETUP-FIREBASE.md.' },
      { status: 503 }
    );
  }

  let body: { type?: string; data?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Body request tidak valid (harus JSON).' }, { status: 400 });
  }

  const { type, data } = body;

  if (!type || !VALID_TYPES.includes(type as ContentType)) {
    return NextResponse.json(
      { error: `"type" harus salah satu dari: ${VALID_TYPES.join(', ')}` },
      { status: 400 }
    );
  }

  if (data === undefined || data === null) {
    return NextResponse.json({ error: '"data" tidak boleh kosong.' }, { status: 400 });
  }

  const docId = type as ContentType;
  const payload = docId === 'settings' ? data : { items: data };

  try {
    await adminDb.doc(`content/${docId}`).set(payload as Record<string, unknown>, { merge: false });
  } catch (err) {
    console.error('[admin/save] Firestore write failed:', err);
    return NextResponse.json({ error: 'Gagal menyimpan ke Firestore.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
