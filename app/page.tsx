import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/sections/Hero";
import Method from "@/components/sections/Method";
import Chunking from "@/components/sections/Chunking";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Method />

      <Chunking />
    </>
  );
}