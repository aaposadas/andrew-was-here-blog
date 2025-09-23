import {
  documentToReactComponents,
  RenderNode,
} from "@contentful/rich-text-react-renderer";
import { BLOCKS, Document } from "@contentful/rich-text-types";
import Image from "next/image";
import Link from "next/link";

interface BlogPost {
  sys: { id: string };
  fields: {
    blogTitle: string;
    blogContent: Document;
    publishedDate: string;
    slug: string;
  };
}

const options: { renderNode: RenderNode } = {
  renderNode: {
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      // runtime check
      const fields = node?.data?.target?.fields;
      if (!fields) return null;

      const { file, title, description } = fields;
      const url = file?.url?.startsWith("http")
        ? file.url
        : `https:${file.url}`;

      return (
        <Image
          src={url}
          alt={description || title || ""}
          style={{ maxWidth: "100%" }}
        />
      );
    },
  },
};

export default async function BlogPostPage(props: PageProps<"/posts/[slug]">) {
  const { slug } = await props.params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const res = await fetch(`${baseUrl}/api/posts/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold">Post not found</h1>
      </main>
    );
  }
  const post: BlogPost = await res.json();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <div className="w-full flex justify-center mb-4">
        <Link href="/" className="block rounded-full pt-4">
          <Image
            src="/profile.jpg"
            alt="profile photo"
            width={60}
            height={60}
            className="rounded-full hover:opacity-80 transition"
          />
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-4">{post.fields.blogTitle}</h1>
      <div className="max-w-2xl px-2">
        {documentToReactComponents(post.fields.blogContent, options)}
      </div>
    </main>
  );
}
