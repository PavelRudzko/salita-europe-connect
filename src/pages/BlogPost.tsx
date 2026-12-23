import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { findBlogPost } from "@/data/blog";
import { quoteHref } from "@/lib/company";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const post = findBlogPost(slug ?? "");
  if (!post) return <NotFound />;
  const logistics = post.category === "Logistics";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <article>
          <header className="border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_top,_hsl(217_91%_60%_/_0.14),_transparent_66%)] pb-12 pt-28 sm:pb-16 sm:pt-32">
            <div className="mx-auto max-w-3xl px-6">
              <Link to="/blog" className="mb-8 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-blue-300 hover:underline focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-blue-300">
                <ArrowLeft size={16} aria-hidden="true" /> Back to Blog
              </Link>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">{post.category}</p>
              <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground glow-text sm:text-5xl">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">{post.intro}</p>
            </div>
          </header>
          <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
            <ol className="space-y-8">
              {post.sections.map((section, index) => (
                <li key={section.heading} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md border border-primary/25 bg-primary/10 text-sm font-semibold text-blue-300">{index + 1}</span>
                  <div>
                    <h2 className="mb-2 font-heading text-xl font-semibold">{section.heading}</h2>
                    <p className="leading-relaxed text-slate-300">{section.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="glass-card mt-12 p-6 sm:p-8">
              <h2 className="font-heading text-xl font-semibold">{logistics ? "Planning a shipment?" : "Buying for your business?"}</h2>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button asChild>
                  <a href={quoteHref(logistics ? "European logistics enquiry" : "Wholesale electronics enquiry")}>Request a quote <ArrowRight size={16} aria-hidden="true" /></a>
                </Button>
                <Link to={logistics ? "/logistics" : "/electronics"} className="text-sm font-medium text-blue-300 hover:underline">{logistics ? "View logistics services" : "View wholesale electronics"}</Link>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
