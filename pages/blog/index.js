import Link from "next/link";
import posts from "../data.json";

export default function BlogIndex({ posts }) {
  return (
    <main style={{ padding: "1.5rem", maxWidth: 720, margin: "0 auto" }}>
      <h1>Blog posts (Pages Router)</h1>
      <p style={{ color: "#475569" }}>Các bài viết được render tĩnh qua SSG.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.75rem" }}>
        {posts.map((post) => (
          <li key={post.id} style={{ padding: "0.75rem", border: "1px solid #e2e8f0", borderRadius: 10 }}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export async function getStaticProps() {
  return { props: { posts } };
}
