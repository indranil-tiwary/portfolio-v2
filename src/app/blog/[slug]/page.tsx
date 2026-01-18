import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getPostSlugs, getAllPosts } from "@/lib/mdx";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas"; 
import Timeline from "@/components/Timeline";
import TableOfContents from "@/components/TableOfContents";
import SocialShare from "@/components/SocialShare";
import Newsletter from "@/components/Newsletter";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";

// Custom components mapping
const components = {
  ScrollyCanvas: (props: any) => <div className="my-8 h-[50vh] relative"><ScrollyCanvas {...props} /></div>,
  Timeline: Timeline,
  pre: (props: any) => <pre {...props} className="bg-white/5 p-4 rounded-lg overflow-x-auto border border-white/10" />,
};

export async function generateStaticParams() {
  const posts = getPostSlugs();
  return posts.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ""),
  }));
}

// Next.js 15+ requires awaiting params
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  // Get Random Related Posts (Naive implementation)
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter(p => p.slug !== slug)
    .sort(() => 0.5 - Math.random())
    .slice(0, 2);

  return (
    <main className="min-h-screen bg-[#121212] text-white">
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-[200px_1fr_300px] gap-12">
        
        {/* Left Sidebar (TOC) */}
        <aside className="hidden lg:block relative">
             <TableOfContents headings={post.headings} />
        </aside>

        {/* Main Content */}
        <article className="min-w-0"> {/* min-w-0 prevents grid blowout */}
            <header className="mb-12 border-b border-white/10 pb-12">
                <span className="text-sm font-mono text-blue-400 mb-4 block">{post.meta.date}</span>
                <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                    {post.meta.title}
                </h1>
                <p className="text-xl text-white/60 italic font-thin">
                    {post.meta.description}
                </p>
                
                {/* Mobile only share */}
                <div className="lg:hidden mt-8">
                    <SocialShare title={post.meta.title} slug={post.slug} />
                </div>
            </header>
            
            <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-400 prose-img:rounded-xl prose-headings:scroll-mt-32">
            <MDXRemote 
                source={post.content} 
                components={components} 
                options={{
                    mdxOptions: {
                        rehypePlugins: [
                            rehypeSlug,
                            [rehypeAutolinkHeadings, { behavior: 'wrap' }],
                            [rehypePrettyCode, { theme: 'github-dark' }]
                        ]
                    }
                }}
            />
            </div>

            {/* Related Articles Component (In-flow) */}
            {relatedPosts.length > 0 && (
                <div className="mt-24 pt-12 border-t border-white/10">
                    <h3 className="text-2xl font-bold mb-8">Read Next</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {relatedPosts.map(p => (
                            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                                <span className="text-xs text-blue-400 font-mono mb-2 block">{p.meta.date}</span>
                                <h4 className="text-lg font-bold group-hover:text-blue-400 transition-colors">{p.meta.title}</h4>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </article>

        {/* Right Sidebar (Widgets) */}
        <aside className="hidden lg:block space-y-8">
            <div className="sticky top-32">
                <SocialShare title={post.meta.title} slug={post.slug} />
                <Newsletter />
            </div>
        </aside>

      </div>
    </main>
  );
}
