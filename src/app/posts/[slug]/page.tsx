import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d} ${y}`;
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return Promise.resolve(params).then(({ slug }) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) return {};
    return {
      title: post.title,
      description: post.tagline,
      openGraph: {
        title: post.title,
        description: post.tagline,
        url: `https://b1scu1tk1d.com/posts/${post.slug}`,
        siteName: "B1SCU1TK1D",
        type: "article",
        publishedTime: post.date,
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.tagline,
      },
      alternates: {
        canonical: `/posts/${post.slug}`,
      },
    };
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <Link
        href="/"
        className="font-mono text-xs tracking-[0.3em] text-cyan hover:text-cream"
      >
        ← BACK TO TRANSMISSIONS
      </Link>

      <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-4">
        <span className="font-mono text-[11px] tracking-[0.3em] text-cyan">
          {formatDate(post.date)}
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-mute">
          {post.tagline}
        </span>
      </div>

      <h1 className="neon-amber mt-6 text-3xl font-bold leading-tight tracking-tight text-cream sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-10 space-y-6">
        {post.sections.map((s, i) => (
          <div key={i}>
            {s.heading && (
              <h2 className="mb-2 font-mono text-sm tracking-[0.15em] text-cyan">
                {`// ${s.heading.toUpperCase()}`}
              </h2>
            )}
            <p className="text-[15px] leading-relaxed text-prose">{s.body}</p>
          </div>
        ))}
      </div>

      {post.links && (
        <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-cyan">
          {post.links.map((link) => (
            <li key={link.url}>
              <a
                className="underline underline-offset-4 hover:text-cream"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}

      {post.signoff && (
        <p className="mt-8 font-mono text-sm text-amber/90">{post.signoff}</p>
      )}

      <div className="mt-14 border-t border-line pt-6">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.3em] text-cyan hover:text-cream"
        >
          ← BACK TO TRANSMISSIONS
        </Link>
      </div>
    </main>
  );
}
