import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";

export default function FeaturedBlogs() {
  const posts = getAllPosts().slice(0, 3); // Get latest 3 posts

  return (
    <section id="blog" className="py-32 bg-[#121212] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-7xl mb-24 text-center">
            <span className="font-thin italic">Latest</span> <span className="font-black">Writing</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <article className="h-full p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-mono text-blue-400">{post.meta.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                        {post.meta.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.meta.description}
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {post.meta.tags?.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/40 border border-white/5">
                            #{tag}
                        </span>
                    ))}
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
            <Link href="/blog" className="inline-block px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 font-medium">
                Read all articles
            </Link>
        </div>
      </div>
    </section>
  );
}
