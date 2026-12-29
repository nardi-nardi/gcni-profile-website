import { organization } from '@/data/organization';
import { getNews, getPosters, getVideos } from '@/services/serverData';
import Home from '@/views/Home';

export const metadata = { alternates: { canonical: '/' } };

const Page = async () => {
  const [news, videos, posters] = await Promise.all([getNews(), getVideos(), getPosters()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Home news={news} videos={videos} posters={posters} />
    </>
  );
};

export default Page;
