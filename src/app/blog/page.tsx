import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import Navbar from "@/components/Navbar";

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-[#121212] text-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 py-32">
        <h1 className="text-4xl md:text-6xl font-bold mb-16">
          <span className="font-thin italic">The</span> <span className="font-black">Log</span>
        </h1>

        <div className="grid gap-8">
          {posts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              className="block group"
            >
              <article className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:scale-[1.01]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h2 className="text-2xl md:text-3xl font-bold group-hover:text-blue-400 transition-colors">
                    {post.meta.title}
                  </h2>
                  <span className="text-sm font-mono text-white/40">
                    {post.meta.date}
                  </span>
                </div>
                <p className="text-lg text-white/70 leading-relaxed">
                  {post.meta.description}
                </p>
                <div className="mt-6 flex gap-2">
                    {post.meta.tags?.map(tag => (
                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 border border-white/5">
                            #{tag}
                        </span>
                    ))}
                </div>
              </article>
            </Link>
          ))}

          {posts.length === 0 && (
            <div className="text-center text-white/40 py-20">
              <p>No entries found. Start writing!</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
