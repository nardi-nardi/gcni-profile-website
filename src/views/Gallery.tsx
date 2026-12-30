'use client';

import { useState } from 'react';
import { Ajakan, Hero, Saringan } from '../components/Bagian';
import { PanggungSantri } from '../components/PemandanganArt';
import { KartuVideo, namaJenis } from '../components/VideoGallery';
import contactData from '../data/contactData';
import { useData } from '../services/dataStore';
import type { Video, VideoType } from '../types';

const jenisVideo: VideoType[] = ['youtube', 'shorts', 'reels'];

const Gallery = ({ videos: initial }: { videos?: Video[] }) => {
  const { status, data: videos = [] } = useData('videos', initial);
  const [filter, setFilter] = useState('all');
  const filteredVideos = filter === 'all' ? videos : videos.filter((video) => video.type === filter);

  // Hanya jenis yang ada videonya
  const ada = jenisVideo.filter((type) => videos.some((video) => video.type === type));

  return (
    <div className="min-h-screen">
      <Hero title="Galeri Video">
        <PanggungSantri />
      </Hero>

      <section className="bg-linear-to-b from-[#e4f3ea] to-white to-60% py-12">
        <div className="container mx-auto max-w-6xl px-4">
          {ada.length > 1 && (
            <Saringan label="Pilih jenis video" items={[{ value: 'all', label: 'Semua' }, ...ada.map((type) => ({ value: type, label: namaJenis[type] }))]} active={filter} onChange={setFilter} />
          )}

          {filteredVideos.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-6">
              {filteredVideos.map((video) => <div key={video.id} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"><KartuVideo video={video} /></div>)}
            </div>
          ) : (
            <p role="status" className="py-12 text-center text-lg text-gray-600">
              {status === 'loading' ? 'Memuat galeri…' : status === 'error' ? 'Video gagal dimuat. Periksa koneksi internet.' : 'Belum ada video'}
            </p>
          )}
        </div>
      </section>

      <Ajakan
        title="Tonton Lebih Banyak"
        links={[{ label: 'Buka YouTube', href: contactData.social.youtube.url }, { label: 'Buka TikTok', href: contactData.social.tiktok.url }]}
      />
    </div>
  );
};

export default Gallery;
