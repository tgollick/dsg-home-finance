import { ssrTrpc } from "@/backend/trpc/ssr-caller";
import NavBar from "@/components/NavBar";
import CTA from "../mortgages/_sections/CTA";
import { Footer } from "../_sections/components/Footer";
import { Card } from "@/components/ui/card";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { buildMetadata } from "@/lib/metadata";
import { format } from "date-fns";
import { enGB } from "date-fns/locale";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Mortgage & Housing Market Blog | DSG Home Finance",
  description:
    "Practical UK mortgage insights, interest rate updates, and Margate, Thanet & Kent property market guides from David Gollick at DSG Home Finance.",
  image: "/og-default.jpg",
  path: "/blogs",
});

function getReadMinutes(content: string): number {
  const wordCount = content
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / 200));
}

function getExcerpt(metaDescription: string | null, content: string): string {
  if (metaDescription && metaDescription.trim().length > 0) {
    return metaDescription;
  }
  const plain = content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;
}

export default async function BlogsPage() {
  let blogs: Awaited<ReturnType<typeof ssrTrpc.blogRouter.getAllBlogs>> = [];
  try {
    blogs = await ssrTrpc.blogRouter.getAllBlogs();
  } catch (err) {
    console.error("Failed to fetch blog posts:", err);
  }

  const [featuredPost, ...otherPosts] = blogs;

  return (
    <main className="w-full flex flex-col items-center border-none">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ]}
      />
      <NavBar />

      {/* Hero Section matching site pages */}
      <div className="relative w-full h-fit bg-[#1e1e1e] flex items-center justify-center">
        <div className="w-full h-full z-0 wave-background absolute opacity-40" />
        <div
          className="absolute inset-0 z-0 opacity-25"
          style={{
            backgroundImage: `
              radial-gradient(125% 125% at 50% 10%, #1e1e1e 40%, #ec4899 100%)
            `,
            backgroundSize: "100% 100%",
          }}
        />

        <section className="relative z-10 w-full max-w-[1400px] px-5 sm:px-6 pt-28 pb-24 sm:pt-36 sm:pb-32 md:pt-44 md:pb-36">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-3xl text-white">
            <span className="inline-block text-xs sm:text-sm font-sans uppercase tracking-widest text-[#F49FB7] font-semibold mb-3">
              DSG Home Finance Journal
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.1] mb-5 sm:mb-6">
              Mortgage &amp; Market Insights
            </h1>
            <p className="text-sm sm:text-base font-sans text-white/90 leading-relaxed max-w-2xl">
              Clear, jargon-free updates on UK mortgage rates, Bank of England
              decisions, and the Margate, Thanet &amp; Kent housing market —
              written to help homeowners, first-time buyers, and landlords make
              confident decisions.
            </p>
          </div>
        </section>

        <div className="custom-shape-divider-bottom-17385957502">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              opacity=".25"
              className="shape-fill"
            />
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              opacity=".5"
              className="shape-fill"
            />
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              className="shape-fill"
            />
          </svg>
        </div>
      </div>

      {/* Articles List */}
      <div className="w-full flex flex-col items-center bg-white text-black">
        <section className="w-full max-w-[1400px] px-5 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24">
          {blogs.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-serif">
                Articles coming soon
              </h2>
              <p className="text-sm sm:text-base font-sans text-gray-600 max-w-md mx-auto">
                We&apos;re putting together our latest mortgage and Kent housing
                market insights. Check back shortly or get in touch with David
                directly.
              </p>
            </div>
          ) : (
            <div className="space-y-10 sm:space-y-12">
              {/* Featured Latest Article */}
              {featuredPost && (
                <Card className="overflow-hidden border-gray-200 transition-shadow hover:shadow-lg group">
                  <Link
                    href={`/${featuredPost.slug}`}
                    className="grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="relative lg:col-span-5 h-60 sm:h-72 lg:h-full min-h-[260px] overflow-hidden">
                      <Image
                        src={featuredPost.image || "/og-default.jpg"}
                        alt={featuredPost.metaTitle || featuredPost.title}
                        width={800}
                        height={600}
                        priority
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-sans">
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F49FB7]/20 text-[#9d2b53] font-semibold">
                            Latest Article
                          </span>
                          <time
                            dateTime={new Date(
                              featuredPost.createdAt
                            ).toISOString()}
                            className="text-muted-foreground"
                          >
                            {format(
                              new Date(featuredPost.createdAt),
                              "dd MMMM yyyy",
                              { locale: enGB }
                            )}
                          </time>
                          <span className="text-muted-foreground">·</span>
                          <span className="text-muted-foreground">
                            {getReadMinutes(featuredPost.content)} minute read
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif leading-tight group-hover:text-[#9d2b53] transition-colors">
                          {featuredPost.title}
                        </h2>
                        <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed line-clamp-3">
                          {getExcerpt(
                            featuredPost.metaDescription,
                            featuredPost.content
                          )}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100 font-sans">
                        <span className="text-xs sm:text-sm text-gray-600">
                          By {featuredPost.author || "David Gollick"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e1e1e] group-hover:text-[#d65780] transition-colors">
                          Read article
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Card>
              )}

              {/* Remaining Articles Grid */}
              {otherPosts.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-gray-200 pb-3">
                    <h2 className="text-2xl sm:text-3xl font-serif">
                      More Articles
                    </h2>
                    <span className="text-xs sm:text-sm font-sans text-muted-foreground">
                      {blogs.length}{" "}
                      {blogs.length === 1 ? "article" : "articles"} published
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {otherPosts.map((post) => {
                      const publishedDate = new Date(post.createdAt);
                      const readMinutes = getReadMinutes(post.content);

                      return (
                        <Card
                          key={post.id}
                          className="overflow-hidden border-gray-200 transition-shadow hover:shadow-md group flex flex-col"
                        >
                          <Link
                            href={`/${post.slug}`}
                            className="flex flex-col h-full"
                          >
                            <div className="relative w-full h-48 sm:h-52 overflow-hidden shrink-0">
                              <Image
                                src={post.image || "/og-default.jpg"}
                                alt={post.metaTitle || post.title}
                                width={600}
                                height={400}
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="flex flex-col justify-between flex-1 p-5 sm:p-6 space-y-4">
                              <div className="space-y-2.5">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                                  <time dateTime={publishedDate.toISOString()}>
                                    {format(publishedDate, "dd MMMM yyyy", {
                                      locale: enGB,
                                    })}
                                  </time>
                                  <span>·</span>
                                  <span>{readMinutes} min read</span>
                                </div>
                                <h3 className="text-xl font-serif leading-snug group-hover:text-[#9d2b53] transition-colors">
                                  {post.title}
                                </h3>
                                <p className="text-sm text-muted-foreground font-sans line-clamp-3 leading-relaxed">
                                  {getExcerpt(
                                    post.metaDescription,
                                    post.content
                                  )}
                                </p>
                              </div>
                              <div className="pt-3 border-t border-gray-100 flex items-center justify-between font-sans">
                                <span className="text-xs text-gray-500">
                                  {post.author || "David Gollick"}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1e1e1e] group-hover:text-[#d65780] transition-colors">
                                  Read more
                                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <CTA />
      <Footer />
    </main>
  );
}
