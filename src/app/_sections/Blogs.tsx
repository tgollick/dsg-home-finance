import { Card } from "@/components/ui/card";
import { format } from "date-fns";
import { enGB } from "date-fns/locale";
import Image from "next/image";
import { ssrTrpc } from "@/backend/trpc/ssr-caller";
import Link from "next/link";

export async function BlogSection() {
  let blogs: Awaited<ReturnType<typeof ssrTrpc.blogRouter.getAllBlogs>> = [];
  try {
    blogs = await ssrTrpc.blogRouter.getAllBlogs();
  } catch (err) {
    console.error("Failed to fetch blog posts:", err);
  }
  const top3Blogs = blogs.slice(0, 3);

  if (top3Blogs.length === 0) {
    return null;
  }

  return (
    <div className="w-full h-fit flex flex-col items-center bg-white text-black border-none">
      <section className="w-full max-w-[1400px] px-5 sm:px-6 pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-tight mb-3 sm:mb-4">
              Our Blog Posts
            </h2>
            <p className="text-sm sm:text-base font-sans text-gray-700 mb-2 leading-relaxed">
              We always like to keep you up to date — that&apos;s why DSG Home
              Finance is committed to sharing practical mortgage and housing
              market insights.
            </p>
          </div>
          <div className="grid gap-5 sm:gap-6">
            {top3Blogs.map((post) => {
              const wordCount = post.content
                .replace(/<[^>]*>/g, " ")
                .trim()
                .split(/\s+/)
                .filter(Boolean).length;
              const readMinutes = Math.max(1, Math.round(wordCount / 200));
              const publishedDate = new Date(post.createdAt);

              return (
                <Card
                  key={post.id}
                  className="overflow-hidden transition-shadow hover:shadow-md"
                >
                  <Link
                    href={"/" + post.slug}
                    className="flex flex-col md:flex-row"
                  >
                    <div className="relative w-full md:w-[240px] h-48 shrink-0">
                      <Image
                        src={post.image || "/og-default.jpg"}
                        alt={post.metaTitle || post.title}
                        className="object-cover w-full h-full"
                        width={500}
                        height={500}
                      />
                    </div>
                    <div className="flex flex-col justify-between p-5 sm:p-6">
                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-serif leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground font-sans line-clamp-3 leading-relaxed">
                          {post.metaDescription}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mt-4 font-sans">
                        <time dateTime={publishedDate.toISOString()}>
                          {format(publishedDate, "dd MMMM yyyy", {
                            locale: enGB,
                          })}
                        </time>
                        <span>·</span>
                        <span>{readMinutes} minute read</span>
                      </div>
                    </div>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
