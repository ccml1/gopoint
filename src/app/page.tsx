import { type HomeParams, HomeView } from "@/components/site/HomeView";

export default async function Home({ searchParams }: { searchParams: Promise<HomeParams> }) {
  return <HomeView params={await searchParams} />;
}
