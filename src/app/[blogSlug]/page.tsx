import { ssrTrpc } from "@/backend/trpc/ssr-caller";
import NavBar from "@/components/NavBar";
import Image from "next/image";
import davidAuthorImage from "../../../public/david-author-image.png";
import CTA from "../mortgages/_sections/CTA";
import { Footer } from "../_sections/components/Footer";
import { Card } from "@/components/ui/card";
import { notFound } from "next/navigation";
import { JSX } from "react";
import type { Metadata } from "next";
import { buildMetadata, SITE } from "@/lib/metadata";
import { BlogPostingSchema, BreadcrumbSchema } from "@/components/StructuredData";
import { format } from "date-fns";
import { enGB } from "date-fns/locale";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ blogSlug: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await ssrTrpc.blogRouter.getAllBlogs();
    return posts.map((post) => ({
      blogSlug: post.slug,
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { blogSlug } = await params;
  let blogPost = null;
  try {
    blogPost = await ssrTrpc.blogRouter.getBlog({ slug: blogSlug });
  } catch {
    blogPost = null;
  }

  if (!blogPost) {
    return buildMetadata({
      title: "Blog Post Not Found | DSG Home Finance",
      path: `/${blogSlug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${blogPost.metaTitle || blogPost.title} | DSG Home Finance`,
    description: blogPost.metaDescription || SITE.description,
    image: blogPost.image || "/og-default.jpg",
    path: `/${blogSlug}`,
    type: "article",
    publishedTime: new Date(blogPost.createdAt).toISOString(),
    modifiedTime: new Date(blogPost.updatedAt).toISOString(),
    authors: [blogPost.author || SITE.author],
  });
}

export default async function Page({
  params,
}: PageProps): Promise<JSX.Element> {
  const { blogSlug } = await params;
  let blogPost = null;
  try {
    blogPost = await ssrTrpc.blogRouter.getBlog({ slug: blogSlug });
  } catch {
    blogPost = null;
  }

  if (!blogPost) {
    notFound();
  }

  const publishedDate = new Date(blogPost.createdAt);
  const updatedDate = new Date(blogPost.updatedAt);

  return (
    <main className="relative w-full flex flex-col items-center border-none bg-[#1e1e1e] text-white">
      <BlogPostingSchema
        title={blogPost.title}
        description={blogPost.metaDescription || SITE.description}
        slug={blogPost.slug}
        author={blogPost.author}
        image={blogPost.image}
        publishedAt={publishedDate}
        updatedAt={updatedDate}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: blogPost.title, path: `/${blogPost.slug}` },
        ]}
      />
      <NavBar />

      <div className="absolute w-full h-full bg-gradient-to-t from-[#F49FB7]/10 to-[#1e1e1e]/60" />
      <div
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(125% 125% at 50% 10%, #1e1e1e 40%, #ec4899 100%)
          `,
          backgroundSize: "100% 100%",
        }}
      />

      <div className="absolute w-full h-full grid-background opacity-10" />
      <article className="w-full h-fit max-w-[1400px] pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-20 px-4 sm:px-6 z-50">
        <div className="mb-4">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-sans text-white/80 hover:text-[#F49FB7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>
        <Card className="w-full p-5 sm:p-6 md:p-10 bg-[#272727] border-[#3f3f3f] text-white bg-opacity-60 font-sans">
          <div className="flex flex-col-reverse md:flex-row md:justify-between items-start md:items-center gap-6 sm:gap-8 mb-8 w-full">
            <div className="flex-1 w-full">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-5 sm:mb-6 font-serif leading-tight">
                {blogPost.title}
              </h1>
              <div className="flex items-center gap-3">
                <Image
                  src={davidAuthorImage}
                  alt="David Gollick, Principal Mortgage Broker at DSG Home Finance"
                  width={300}
                  height={300}
                  className="rounded-full aspect-square w-12 sm:w-14 shrink-0"
                  priority
                />
                <div className="flex flex-col justify-evenly">
                  <p className="text-base sm:text-lg md:text-xl">
                    {blogPost.author}
                  </p>
                  <time
                    dateTime={publishedDate.toISOString()}
                    className="text-gray-400 text-sm"
                  >
                    {format(publishedDate, "dd MMMM yyyy", { locale: enGB })}
                  </time>
                </div>
              </div>
            </div>
            <div className="w-full md:max-w-[500px] h-52 sm:h-72 md:h-[300px]">
              <Image
                src={blogPost.image || "/og-default.jpg"}
                width={500}
                height={500}
                alt={blogPost.title}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />
        </Card>
      </article>
      <CTA />
      <Footer />
    </main>
  );
}
