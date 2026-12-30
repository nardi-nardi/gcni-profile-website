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
      <div className="aspect-video bg-gray-900">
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
