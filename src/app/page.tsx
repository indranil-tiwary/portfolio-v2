import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Timeline from "@/components/Timeline";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import FeaturedBlogs from "@/components/FeaturedBlogs";

export default function Home() {
  return (
    <main className="relative bg-[#121212] min-h-screen">
      <Navbar />
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      
      <About />
      <Timeline />
      <Skills />
      <FeaturedBlogs />
      <Contact />
      
      {/* Small footer credit */}
      {/* <footer className="py-6 text-center text-white/20 text-xs"> */}
        {/* <p>Built with Next.js, Framer Motion & Tailwind.</p> */}
      {/* </footer> */}
    </main>
  );
}
