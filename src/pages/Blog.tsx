import { ArrowRight, BookOpen, Package, PanelsTopLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts, blogPostPath } from "@/data/blog";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_top,_hsl(217_91%_60%_/_0.14),_transparent_66%)] pb-14 pt-32 sm:pb-20 sm:pt-40">
          <div className="mx-auto max-w-5xl px-6">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              <BookOpen size={16} aria-hidden="true" /> Salita Trade
            </p>
            <h1 className="font-heading text-5xl font-bold tracking-tight text-foreground glow-text sm:text-7xl">Blog</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">Practical guides on European freight and buying electronics for your business.</p>
          </div>
        </section>
        <section aria-labelledby="blog-articles" className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <h2 id="blog-articles" className="mb-6 font-heading text-2xl font-semibold">Articles</h2>
          {blogPosts.length ? (
            <ul className="grid gap-5">
              {blogPosts.map((post) => {
                const Icon = post.category === "Logistics" ? Package : PanelsTopLeft;
                return (
                  <li key={post.slug}>
                    <Link to={blogPostPath(post.slug)} className="group glass-card flex flex-col overflow-hidden transition-colors hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:flex-row">
                      <div aria-hidden="true" className="grid min-h-28 shrink-0 place-items-center border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_center,_hsl(217_91%_60%_/_0.19),_transparent_75%)] text-blue-300 sm:w-44 sm:border-b-0 sm:border-r">
                        <Icon size={48} strokeWidth={1.25} />
                      </div>
                      <div className="p-6 sm:p-8">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-300">{post.category}</p>
                        <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">{post.title}</h3>
                        <p className="mt-2 leading-relaxed text-slate-300">{post.description}</p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">Read article <ArrowRight size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" /></span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : <p className="text-slate-300">The first articles are coming soon.</p>}
        </section>
      </main>
      <Footer />
    </div>
  );
}
