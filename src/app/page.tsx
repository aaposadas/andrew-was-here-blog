import Image from "next/image";
import { Document } from "@contentful/rich-text-types";
import AnimatedFooter from "@/components/AnimatedFooter";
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

export default async function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const res = await fetch(`${baseUrl}/api/posts`, {
    cache: "no-store",
  });
  const posts: BlogPost[] = await res.json();

  return (
    <main className="flex flex-col items-center justify-between max-h-screen z-10">
      <div className="flex flex-col items-center space-y-4 py-8">
        <div>
          <Image
            src="/profile.jpg"
            alt="profile photo"
            width={180}
            height={180}
            className="rounded-full"
          />
        </div>
        <div>
          <h1>
            Andrew was <span className="font-light">Here</span>
          </h1>
          <ul className="divide-y divide-gray-200">
            {posts && posts.length > 0 ? (
              posts.map((post) => (
                <li key={post.sys.id} className="py-4">
                  <Link
                    href={`/posts/${post.fields.slug}`}
                    className="hover:opacity-80"
                  >
                    <h3 className="text-xl font-semibold">
                      {post.fields.blogTitle}
                    </h3>
                    <time
                      dateTime={post.fields.publishedDate}
                      className="text-gray-500 text-sm"
                    >
                      {new Date(post.fields.publishedDate).toLocaleDateString(
                        undefined,
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </time>
                  </Link>
                </li>
              ))
            ) : (
              <li className="py-4 text-gray-500 italic">
                No blog entries yet.
              </li>
            )}
          </ul>
        </div>
      </div>
      <AnimatedFooter />
    </main>
  );
}
