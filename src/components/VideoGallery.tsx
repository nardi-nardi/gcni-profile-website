'use client';

import Link from 'next/link';
import { useData } from '../services/dataStore';
import type { Video, VideoType } from '../types';
import { JudulBagian, Muncul, tombolUtama } from './Bagian';

export const namaJenis: Record<VideoType, string> = { youtube: 'YouTube', shorts: 'YouTube Shorts', reels: 'Instagram Reels' };

const embedUrl = ({ url, type }: Video) => {
  if (type === 'reels') {
    const id = url.match(/(?:reels?|p)\/([\w-]+)/)?.[1];
    return id ? `https://www.instagram.com/reel/${id}/embed` : null;
  }
  const id = url.match(/(?:youtu\.be\/|\/embed\/|\/v\/|\/shorts\/|[?&]v=)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : null;
};

export const KartuVideo = ({ video }: { video: Video }) => {
  const src = embedUrl(video);
  return (
    <article className="h-full overflow-hidden rounded-xl bg-white shadow-lg">
      {/* Panggung kecil seperti di gambar bagian atas Galeri */}
      <svg viewBox="0 0 360 30" className="block w-full" aria-hidden="true">
        <path d="M0 0 H360 V30 H0 Z" fill="#065f46" /><path d="M0 0 H360 V9 H0 Z" fill="#fffdf7" />
        <path d={Array.from({ length: 12 }, (_, i) => `M${i * 30} 9 h30 l-15 16 Z`).join(' ')} fill="#f2b632" />
      </svg>
      <div className="aspect-video border-x-8 border-[#c4523a] bg-gray-900">
        {src ? (
          <iframe
            src={src}
            title={video.title}
            loading="lazy"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <a href={video.url} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-center text-white underline">Buka video</a>
        )}
      </div>
      <div aria-hidden="true" className="h-3 border-t-4 border-[#f3e6c8] bg-[#8a6a44]" />
      <div className="p-5">
        <p className="mb-1 text-sm text-gray-600">{namaJenis[video.type]}</p>
        <h3 className="line-clamp-2 text-lg font-bold text-gray-900">{video.title}</h3>
        {video.description && <p className="mt-2 line-clamp-3 text-gray-600">{video.description}</p>}
      </div>
    </article>
  );
};

/** Video pilihan di beranda. */
const VideoGallery = ({ videos: initial }: { videos?: Video[] }) => {
  const { data: allVideos = [] } = useData('videos', initial);
  const videos = allVideos.filter((video) => video.isPinned === true).slice(0, 6);

  if (videos.length === 0) return null;

  return (
    <section className="bg-gray-50 py-16">
      <Muncul className="container mx-auto max-w-6xl px-4">
        <JudulBagian title="Video Kegiatan Santri" />
        <div className="flex flex-wrap justify-center gap-6">
          {videos.map((video) => <div key={video.id} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"><KartuVideo video={video} /></div>)}
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery" className={tombolUtama}>Lihat Semua Video</Link>
        </div>
      </Muncul>
    </section>
  );
};

export default VideoGallery;
