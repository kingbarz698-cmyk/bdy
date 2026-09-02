'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Settings, Memory, Thing, GalleryItem, MoodboardItem } from '@/lib/content';

type ContentBundle = {
  firebaseConfigured: boolean;
  settings: Settings;
  memories: Memory[];
  things: Thing[];
  littleThings: unknown[];
  gallery: GalleryItem[];
  moodboard: MoodboardItem[];
};

type Tab =
  | 'settings'
  | 'titles'
  | 'memories'
  | 'gallery'
  | 'moodboard'
  | 'things'
  | 'video';

async function uploadFile(file: File): Promise<{ url: string; type: 'image' | 'video' }> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Upload gagal.');
  return json as { url: string; type: 'image' | 'video' };
}

async function saveContent(type: string, data: unknown) {
  const res = await fetch('/api/admin/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, data }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Gagal menyimpan.');
}

/* ------------------------------------------------------------------ */

function FieldLabel({ children }: { children: ReactNode }) {
  return <label className="block text-[12px] font-semibold text-navy mb-1">{children}</label>;
}

const inputClass =
  'w-full rounded-md border border-rule bg-white px-3 py-2 text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-blue-soft';

function Hint({ children }: { children: ReactNode }) {
  return <p className="text-[11px] text-muted mt-1">{children}</p>;
}

function PhotoUploadField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string | undefined;
  onChange: (url: string) => void;
  hint?: string;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | null) => {
    if (!file) return;
    setIsUploading(true);
    setError(null);
    try {
      const { url } = await uploadFile(file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-center gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="w-16 h-16 object-cover rounded-md border border-rule" />
        ) : (
          <div className="w-16 h-16 rounded-md border border-dashed border-rule flex items-center justify-center text-[10px] text-muted text-center px-1">
            Belum ada
          </div>
        )}
        <div className="flex-1">
          <input
            type="file"
            accept="image/*"
            disabled={isUploading}
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            className="block w-full text-[12px] text-muted file:mr-3 file:rounded-md file:border-0 file:bg-navy file:text-white file:px-3 file:py-1.5 file:text-[12px] file:cursor-pointer"
          />
          {isUploading && <p className="text-[11px] text-blue mt-1">Mengunggah...</p>}
          {error && <p className="text-[11px] text-red-600 mt-1">{error}</p>}
          {hint && !isUploading && !error && <Hint>{hint}</Hint>}

          <div className="mt-2">
            <input
              key={value}
              type="text"
              placeholder="atau tempel URL foto dari Cloudinary di sini"
              defaultValue={value ?? ''}
              onBlur={(e) => {
                const v = e.target.value.trim();
                if (v && v !== value) onChange(v);
              }}
              className="w-full rounded-md border border-rule bg-white px-2.5 py-1.5 text-[12px] text-ink focus:outline-none focus:ring-2 focus:ring-blue-soft"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoField({
  urlValue,
  posterValue,
  onUrlChange,
  onPosterChange,
}: {
  urlValue: string | undefined;
  posterValue: string | undefined;
  onUrlChange: (url: string) => void;
  onPosterChange: (url: string) => void;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | null) => {
    if (!file) return;
    setIsUploading(true);
    setError(null);
    try {
      const { url, type } = await uploadFile(file);
      if (type !== 'video') {
        setError('File yang dipilih bukan video.');
        return;
      }
      onUrlChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <FieldLabel>Upload File Video (MP4/WEBM/MOV, maks 100MB)</FieldLabel>
        <input
          type="file"
          accept="video/*"
          disabled={isUploading}
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          className="block w-full text-[12px] text-muted file:mr-3 file:rounded-md file:border-0 file:bg-navy file:text-white file:px-3 file:py-1.5 file:text-[12px] file:cursor-pointer"
        />
        {isUploading && <p className="text-[11px] text-blue mt-1">Mengunggah video, mohon tunggu...</p>}
        {error && <p className="text-[11px] text-red-600 mt-1">{error}</p>}
        <Hint>
          Video besar bisa gagal ter-upload tergantung tempat hosting kamu. Kalau gagal, coba
          kompres videonya dulu, atau pakai opsi link di bawah (misal upload ke YouTube sebagai
          "Unlisted", lalu tempel link-nya).
        </Hint>
      </div>

      <div>
        <FieldLabel>Atau tempel Link Video (YouTube, dsb)</FieldLabel>
        <input
          className={inputClass}
          placeholder="https://youtube.com/watch?v=... atau link video langsung"
          value={urlValue ?? ''}
          onChange={(e) => onUrlChange(e.target.value)}
        />
      </div>

      {urlValue && (
        <p className="text-[11px] text-muted break-all">
          Video aktif saat ini: <span className="text-navy">{urlValue}</span>
        </p>
      )}

      <PhotoUploadField
        label="Thumbnail / Poster Video"
        value={posterValue}
        onChange={onPosterChange}
        hint="Gambar yang tampil sebelum video diputar."
      />
    </div>
  );
}

function SaveBar({
  onSave,
  status,
}: {
  onSave: () => void;
  status: 'idle' | 'saving' | 'saved' | 'error';
}) {
  return (
    <div className="sticky bottom-0 -mx-6 md:-mx-8 mt-8 border-t border-rule bg-paper/95 backdrop-blur px-6 md:px-8 py-4 flex items-center justify-between">
      <span className="text-[12px] text-muted">
        {status === 'saving' && 'Menyimpan...'}
        {status === 'saved' && '✓ Tersimpan.'}
        {status === 'error' && 'Gagal menyimpan, coba lagi.'}
        {status === 'idle' && ' '}
      </span>
      <button
        onClick={onSave}
        disabled={status === 'saving'}
        className="rounded-full bg-navy text-white text-[13px] font-semibold px-6 py-2.5 disabled:opacity-50"
      >
        Simpan Perubahan
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const TABS: [Tab, string][] = [
  ['settings', 'Pengaturan Umum'],
  ['titles', 'Judul Setiap Halaman'],
  ['memories', '8 Bulan Kenangan'],
  ['gallery', 'Galeri (Scroll)'],
  ['moodboard', 'Moodboard (3 Foto)'],
  ['things', '20 Hal Tentang Dia'],
  ['video', 'Video'],
];

export default function AdminPage() {
  const [bundle, setBundle] = useState<ContentBundle | null>(null);
  const [tab, setTab] = useState<Tab>('settings');
  const [settings, setSettings] = useState<Settings | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [things, setThings] = useState<Thing[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [moodboard, setMoodboard] = useState<MoodboardItem[]>([]);
  const [status, setStatus] = useState<Record<Tab, 'idle' | 'saving' | 'saved' | 'error'>>({
    settings: 'idle',
    titles: 'idle',
    memories: 'idle',
    gallery: 'idle',
    moodboard: 'idle',
    things: 'idle',
    video: 'idle',
  });

  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/content')
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || `Gagal memuat (status ${r.status}).`);
        return json as ContentBundle;
      })
      .then((data) => {
        setBundle(data);
        setSettings(data.settings);
        setMemories(data.memories);
        setThings(data.things);
        setGallery(data.gallery);
        setMoodboard(data.moodboard);
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Gagal memuat konten.');
      });
  }, []);

  const markSaving = (t: Tab) => setStatus((s) => ({ ...s, [t]: 'saving' }));
  const markDone = (t: Tab, ok: boolean) =>
    setStatus((s) => ({ ...s, [t]: ok ? 'saved' : 'error' }));

  // "settings" and "titles" and "video" tabs all edit the same `settings`
  // object, just saved to the same Firestore doc.
  const saveSettings = async (t: Tab) => {
    if (!settings) return;
    markSaving(t);
    try {
      await saveContent('settings', settings);
      markDone(t, true);
    } catch {
      markDone(t, false);
    }
  };

  const handleSaveMemories = async () => {
    markSaving('memories');
    try {
      await saveContent('memories', memories.map((m, i) => ({ ...m, order: i + 1 })));
      markDone('memories', true);
    } catch {
      markDone('memories', false);
    }
  };

  const handleSaveGallery = async () => {
    markSaving('gallery');
    try {
      await saveContent('gallery', gallery.map((g, i) => ({ ...g, order: i + 1 })));
      markDone('gallery', true);
    } catch {
      markDone('gallery', false);
    }
  };

  const handleSaveMoodboard = async () => {
    markSaving('moodboard');
    try {
      await saveContent('moodboard', moodboard.map((m, i) => ({ ...m, order: i + 1 })));
      markDone('moodboard', true);
    } catch {
      markDone('moodboard', false);
    }
  };

  const handleSaveThings = async () => {
    markSaving('things');
    try {
      await saveContent('things', things.map((t, i) => ({ ...t, order: i + 1 })));
      markDone('things', true);
    } catch {
      markDone('things', false);
    }
  };

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6">
        <div className="max-w-md text-center">
          <p className="text-navy text-sm font-semibold mb-2">Gagal memuat konten admin.</p>
          <p className="text-muted text-[13px]">{loadError}</p>
          <p className="text-muted text-[12px] mt-4">
            Cek jendela terminal tempat <code>npm run dev</code> berjalan — biasanya ada pesan
            error yang lebih detail di situ (misal soal <code>.env.local</code>).
          </p>
        </div>
      </div>
    );
  }

  if (!bundle || !settings) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <p className="text-navy text-sm">Memuat konten...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-24">
      <header className="border-b border-rule px-6 md:px-8 py-6 max-w-3xl mx-auto">
        <h1 className="font-instrument text-3xl text-navy">Kelola Konten — Bebe Birthday</h1>
        <p className="text-[13px] text-muted mt-1">
          Halaman ini tidak terhubung dari mana pun di situs utama — jangan bagikan link-nya.
        </p>
        {!bundle.firebaseConfigured && (
          <div className="mt-4 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[13px] px-4 py-3">
            ⚠️ Firebase belum dikonfigurasi. Perubahan di sini <b>tidak akan tersimpan</b> sampai kamu
            mengisi <code>.env.local</code> sesuai <code>SETUP-FIREBASE.md</code>, lalu restart
            server (<code>npm run dev</code>).
          </div>
        )}
      </header>

      <div className="max-w-3xl mx-auto px-6 md:px-8">
        {/* Tabs */}
        <div className="flex gap-2 mt-6 mb-8 border-b border-rule overflow-x-auto">
          {TABS.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`shrink-0 px-4 py-2 text-[13px] font-semibold border-b-2 -mb-px transition-colors ${
                tab === key ? 'border-navy text-navy' : 'border-transparent text-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* SETTINGS TAB */}
        {tab === 'settings' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel>Nama Penerima</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.recipientName}
                  onChange={(e) => setSettings({ ...settings, recipientName: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Usia</FieldLabel>
                <input
                  type="number"
                  className={inputClass}
                  value={settings.age}
                  onChange={(e) => setSettings({ ...settings, age: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel>Tanggal Ulang Tahun (mis. "01 January")</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.anniversary}
                  onChange={(e) => setSettings({ ...settings, anniversary: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Meta Header (mis. "01.01 / 2026")</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.heroMeta}
                  onChange={(e) => setSettings({ ...settings, heroMeta: e.target.value })}
                />
              </div>
            </div>

            <div>
              <FieldLabel>Teks Intro</FieldLabel>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.intro}
                onChange={(e) => setSettings({ ...settings, intro: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel>Isi Surat</FieldLabel>
              <textarea
                className={inputClass}
                rows={8}
                value={settings.letter}
                onChange={(e) => setSettings({ ...settings, letter: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel>Penutup Surat (mis. "Love, always")</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.letterClosing}
                  onChange={(e) => setSettings({ ...settings, letterClosing: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Pesan Akhir</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.finalMessage}
                  onChange={(e) => setSettings({ ...settings, finalMessage: e.target.value })}
                />
              </div>
            </div>

            <SaveBar onSave={() => saveSettings('settings')} status={status.settings} />
          </div>
        )}

        {/* TITLES + PHOTOS PER SECTION TAB */}
        {tab === 'titles' && (
          <div className="space-y-6">
            <p className="text-[12px] text-muted">
              Semua judul di bawah ini bisa diisi bebas. Untuk judul 2 baris, tekan Enter di dalam
              kotak teks untuk membuat baris baru.
            </p>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Hero (Halaman Pembuka Utama)</span>
              <div>
                <FieldLabel>Judul Besar</FieldLabel>
                <textarea
                  className={inputClass}
                  rows={2}
                  value={settings.heroLine}
                  onChange={(e) => setSettings({ ...settings, heroLine: e.target.value })}
                />
              </div>
              <PhotoUploadField
                label="Foto Hero"
                value={settings.heroPhotoUrl}
                onChange={(url) => setSettings({ ...settings, heroPhotoUrl: url })}
              />
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Introduction</span>
              <div>
                <FieldLabel>Judul</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.introTitle}
                  onChange={(e) => setSettings({ ...settings, introTitle: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Teks Paragraf</FieldLabel>
                <textarea
                  className={inputClass}
                  rows={5}
                  value={settings.intro}
                  onChange={(e) => setSettings({ ...settings, intro: e.target.value })}
                />
              </div>
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">OUR 8 MONTHS</span>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.eightMonthsTitle}
                onChange={(e) => setSettings({ ...settings, eightMonthsTitle: e.target.value })}
              />
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Memory Horizontal Scroll</span>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.galleryTitle}
                onChange={(e) => setSettings({ ...settings, galleryTitle: e.target.value })}
              />
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Things That Feel Like Bebe</span>
              <div>
                <FieldLabel>Judul</FieldLabel>
                <textarea
                  className={inputClass}
                  rows={2}
                  value={settings.thingsFeelTitle}
                  onChange={(e) => setSettings({ ...settings, thingsFeelTitle: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Teks di badge bawah (mis. "CAPTION WITH BEBE")</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.thingsFeelCaption}
                  onChange={(e) => setSettings({ ...settings, thingsFeelCaption: e.target.value })}
                />
              </div>
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">20 Things About Bebe</span>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.twentyThingsTitle}
                onChange={(e) => setSettings({ ...settings, twentyThingsTitle: e.target.value })}
              />
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">10 Little Things I Remember</span>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.littleThingsTitle}
                onChange={(e) => setSettings({ ...settings, littleThingsTitle: e.target.value })}
              />
              <PhotoUploadField
                label="Foto gantungan kunci"
                value={settings.keychainPhotoUrl}
                onChange={(url) => setSettings({ ...settings, keychainPhotoUrl: url })}
              />
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Video</span>
              <div>
                <FieldLabel>Judul</FieldLabel>
                <input
                  className={inputClass}
                  value={settings.videoTitle}
                  onChange={(e) => setSettings({ ...settings, videoTitle: e.target.value })}
                />
              </div>
              <div>
                <FieldLabel>Caption di bawah tombol Play</FieldLabel>
                <textarea
                  className={inputClass}
                  rows={2}
                  value={settings.videoCaption}
                  onChange={(e) => setSettings({ ...settings, videoCaption: e.target.value })}
                />
              </div>
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Happy Birthday (bagian dari Final Surprise)</span>
              <p className="text-[11px] text-muted">
                Usia, dan pesan penutup untuk bagian ini diatur di tab
                &quot;Pengaturan Umum&quot; (kolom Usia dan Pesan Akhir) — tampil di atas kotak
                kado pada halaman Final Surprise.
              </p>
            </div>

            <div className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
              <span className="text-[12px] font-bold text-navy">Final Surprise</span>
              <textarea
                className={inputClass}
                rows={2}
                value={settings.finalSurpriseTitle}
                onChange={(e) => setSettings({ ...settings, finalSurpriseTitle: e.target.value })}
              />
              <PhotoUploadField
                label="Foto di dalam kotak kado"
                value={settings.finalPhotoUrl}
                onChange={(url) => setSettings({ ...settings, finalPhotoUrl: url })}
              />
            </div>

            <SaveBar onSave={() => saveSettings('titles')} status={status.titles} />
          </div>
        )}

        {/* MEMORIES TAB */}
        {tab === 'memories' && (
          <div className="space-y-6">
            {memories.map((memory, i) => (
              <div key={i} className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-navy">Bulan {i + 1}</span>
                  <button
                    onClick={() => setMemories(memories.filter((_, idx) => idx !== i))}
                    className="text-[12px] text-red-600"
                  >
                    Hapus
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Judul</FieldLabel>
                    <input
                      className={inputClass}
                      value={memory.title}
                      onChange={(e) => {
                        const next = [...memories];
                        next[i] = { ...memory, title: e.target.value };
                        setMemories(next);
                      }}
                    />
                  </div>
                  <div>
                    <FieldLabel>Tanggal</FieldLabel>
                    <input
                      className={inputClass}
                      value={memory.date}
                      onChange={(e) => {
                        const next = [...memories];
                        next[i] = { ...memory, date: e.target.value };
                        setMemories(next);
                      }}
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel>Cerita</FieldLabel>
                  <textarea
                    className={inputClass}
                    rows={3}
                    value={memory.story}
                    onChange={(e) => {
                      const next = [...memories];
                      next[i] = { ...memory, story: e.target.value };
                      setMemories(next);
                    }}
                  />
                </div>
                <PhotoUploadField
                  label="Foto"
                  value={memory.photoUrl}
                  onChange={(url) => {
                    const next = [...memories];
                    next[i] = { ...memory, photoUrl: url };
                    setMemories(next);
                  }}
                />
              </div>
            ))}

            <button
              onClick={() =>
                setMemories([
                  ...memories,
                  { order: memories.length + 1, title: '', date: '', photoUrl: '', story: '' },
                ])
              }
              className="text-[13px] font-semibold text-navy border border-navy rounded-full px-4 py-2"
            >
              + Tambah Bulan
            </button>

            <SaveBar onSave={handleSaveMemories} status={status.memories} />
          </div>
        )}

        {/* GALLERY TAB */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            <p className="text-[12px] text-muted">
              Ini foto-foto di halaman "Memory Horizontal Scroll" (galeri geser ke samping).
            </p>
            {gallery.map((item, i) => (
              <div key={i} className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-navy">Foto {i + 1}</span>
                  <button
                    onClick={() => setGallery(gallery.filter((_, idx) => idx !== i))}
                    className="text-[12px] text-red-600"
                  >
                    Hapus
                  </button>
                </div>
                <div>
                  <FieldLabel>Caption</FieldLabel>
                  <input
                    className={inputClass}
                    value={item.caption}
                    onChange={(e) => {
                      const next = [...gallery];
                      next[i] = { ...item, caption: e.target.value };
                      setGallery(next);
                    }}
                  />
                </div>
                <PhotoUploadField
                  label="Foto"
                  value={item.photoUrl}
                  onChange={(url) => {
                    const next = [...gallery];
                    next[i] = { ...item, photoUrl: url };
                    setGallery(next);
                  }}
                />
              </div>
            ))}

            <button
              onClick={() =>
                setGallery([...gallery, { order: gallery.length + 1, photoUrl: '', caption: '' }])
              }
              className="text-[13px] font-semibold text-navy border border-navy rounded-full px-4 py-2"
            >
              + Tambah Foto
            </button>

            <SaveBar onSave={handleSaveGallery} status={status.gallery} />
          </div>
        )}

        {/* MOODBOARD TAB */}
        {tab === 'moodboard' && (
          <div className="space-y-6">
            <p className="text-[12px] text-muted">
              3 foto di halaman "Things That Feel Like Bebe" (susunan moodboard).
            </p>
            {moodboard.map((item, i) => (
              <div key={i} className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
                <span className="text-[12px] font-bold text-navy">Foto {i + 1}</span>
                <PhotoUploadField
                  label="Foto"
                  value={item.photoUrl}
                  onChange={(url) => {
                    const next = [...moodboard];
                    next[i] = { ...item, photoUrl: url };
                    setMoodboard(next);
                  }}
                />
                <div>
                  <FieldLabel>Caption (opsional)</FieldLabel>
                  <input
                    className={inputClass}
                    value={item.caption ?? ''}
                    onChange={(e) => {
                      const next = [...moodboard];
                      next[i] = { ...item, caption: e.target.value };
                      setMoodboard(next);
                    }}
                  />
                </div>
              </div>
            ))}

            <SaveBar onSave={handleSaveMoodboard} status={status.moodboard} />
          </div>
        )}

        {/* THINGS TAB */}
        {tab === 'things' && (
          <div className="space-y-6">
            {things.map((thing, i) => (
              <div key={i} className="rounded-lg border border-rule bg-white/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-navy">Hal #{i + 1}</span>
                  <button
                    onClick={() => setThings(things.filter((_, idx) => idx !== i))}
                    className="text-[12px] text-red-600"
                  >
                    Hapus
                  </button>
                </div>
                <div>
                  <FieldLabel>Kata Kunci (mis. "BLUE")</FieldLabel>
                  <input
                    className={inputClass}
                    value={thing.keyword}
                    onChange={(e) => {
                      const next = [...things];
                      next[i] = { ...thing, keyword: e.target.value };
                      setThings(next);
                    }}
                  />
                </div>
                <div>
                  <FieldLabel>Cerita/Observasi</FieldLabel>
                  <textarea
                    className={inputClass}
                    rows={2}
                    value={thing.observation}
                    onChange={(e) => {
                      const next = [...things];
                      next[i] = { ...thing, observation: e.target.value };
                      setThings(next);
                    }}
                  />
                </div>
                <PhotoUploadField
                  label="Foto (opsional — hanya tampil untuk sebagian kartu)"
                  value={thing.photoUrl}
                  onChange={(url) => {
                    const next = [...things];
                    next[i] = { ...thing, photoUrl: url };
                    setThings(next);
                  }}
                />
              </div>
            ))}

            <button
              onClick={() =>
                setThings([...things, { order: things.length + 1, keyword: '', observation: '' }])
              }
              className="text-[13px] font-semibold text-navy border border-navy rounded-full px-4 py-2"
            >
              + Tambah Hal
            </button>

            <SaveBar onSave={handleSaveThings} status={status.things} />
          </div>
        )}

        {/* VIDEO TAB */}
        {tab === 'video' && (
          <div className="space-y-5">
            <VideoField
              urlValue={settings.videoUrl}
              posterValue={settings.videoPoster}
              onUrlChange={(url) => setSettings({ ...settings, videoUrl: url })}
              onPosterChange={(url) => setSettings({ ...settings, videoPoster: url })}
            />
            <SaveBar onSave={() => saveSettings('video')} status={status.video} />
          </div>
        )}
      </div>
    </div>
  );
}
