const media = (file: string) => `https://gcni-files.gcni.workers.dev/media/${file}`;

export const programs = [
  {
    id: 'tahfidz',
    title: 'Tahfidz',
    subtitle: "Program Hafalan Al-Qur'an",
    description: "Program intensif hafalan Al-Qur'an dengan metode terbukti dan bimbingan ustadz berpengalaman untuk membentuk generasi Qur'ani.",
    image: media('c45a09f5-d9aa-4553-8831-80efff3c20b9.jpg'),
    features: ['Target Hafalan 30 Juz', 'Metode Pembelajaran Efektif', 'Bimbingan Ustadz Berpengalaman', 'Evaluasi Berkala', 'Pembinaan Karakter Islami', 'Tahsin & Tajwid']
  },
  {
    id: 'courtesy',
    title: 'Courtesy',
    subtitle: 'Pendidikan Karakter & Adab',
    description: 'Pembentukan akhlak mulia, etika, dan sopan santun sebagai dasar kepribadian Islami yang unggul dan berkarakter.',
    image: media('27dea196-9211-4222-a4d5-43ecbcd65ca7.jpg'),
    features: ['Pembinaan Akhlak Mulia', 'Pendidikan Adab Islami', 'Etika & Sopan Santun', 'Leadership Training', 'Character Building', 'Public Speaking']
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    subtitle: 'Program Kewirausahaan',
    description: 'Mengembangkan jiwa wirausaha, kreativitas, dan kemandirian ekonomi sejak dini untuk mencetak santripreneur yang sukses.',
    image: media('6bbf6d01-4677-46bd-94c0-e4e2beb62c74.jpg'),
    features: ['Pelatihan Business Skill', 'Praktik Bisnis Nyata', 'Mentoring dari Praktisi', 'Project-Based Learning', 'Digital Marketing', 'Financial Literacy']
  },
  {
    id: 'international',
    title: 'International Program',
    subtitle: 'Kurikulum Cambridge',
    description: 'Program dengan standar internasional Cambridge untuk mempersiapkan santri bersaing di kancah global dengan tetap berpegang pada nilai Islam.',
    image: media('fc0da350-c976-47fe-ae49-f738795efc82.jpg'),
    features: ['Kurikulum Cambridge', 'Standar Internasional', 'Bilingual Education', 'Global Perspective', 'International Certification', 'Exchange Program Ready']
  },
  {
    id: 'language',
    title: 'Language Development Center',
    subtitle: 'Pengembangan Bahasa',
    description: 'Pusat pengembangan kemampuan berbahasa Arab dan Inggris secara intensif untuk mendukung komunikasi global dan pemahaman Islam.',
    image: media('4743f5a8-ccc5-4fb2-a3e2-9a8e95d3d616.jpg'),
    features: ['Bahasa Arab Intensif', 'English Proficiency', 'Conversation Practice', 'Language Lab', 'Native Speaker Instruction', 'Language Certification']
  }
];
