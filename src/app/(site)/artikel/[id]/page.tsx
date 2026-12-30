import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, pageMetadata } from '@/data/site';
import { beritaLd, remahLd } from '@/data/organization';
import { getNews, getNewsById } from '@/services/serverData';
import Artikel from '@/views/Artikel';

interface Props {
  params: Promise<{ id: string }>;
}

export const generateStaticParams = async () => ((await getNews()) ?? []).map(({ id }) => ({ id }));

/** Berita baru bisa belum masuk daftar yang tersimpan, jadi dicari langsung juga. */
const load = async (id: string) => {
  const news = (await getNews()) ?? [];
  const listed = news.find((item) => item.id === id);
  if (listed) return { article: listed, news };
  const article = await getNewsById(id);
  return { article, news: article ? [article, ...news] : undefined };
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const { article } = await load(id);
  if (!article) return { title: `Berita - ${SITE_NAME}` };
  const metadata = pageMetadata(`/artikel/${id}`, `${article.title} - GCNI`, article.excerpt, article.image);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: article.date, section: article.category, tags: article.tags }
  };
};

const Page = async ({ params }: Props) => {
  const { id } = await params;
  const { article, news } = await load(id);
  if (article === null) notFound();
  return (
    <>
      {article && <JsonLd data={[beritaLd(article), remahLd([['Berita', '/berita'], [article.title, `/artikel/${id}`]])]} />}
      <Artikel id={id} news={news} />
    </>
  );
};

export default Page;
