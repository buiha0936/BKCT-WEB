import HomeClient from "@/components/HomeClient";
import { loadAllSiteContent } from "@/lib/content";

export default function Home() {
  const content = loadAllSiteContent();
  return <HomeClient content={content} />;
}
