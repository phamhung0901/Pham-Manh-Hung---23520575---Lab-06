import posts from "../data.json";

export default function BlogPost({ post }) {
  if (!post) return <div style={{ padding: "1.5rem" }}>Đang tải (fallback)...</div>;
  return (
    <main style={{ padding: "1.5rem", maxWidth: 720, margin: "0 auto" }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </main>
  );
}

export async function getStaticPaths() {
  const paths = posts.map((p) => ({ params: { id: p.id } }));
  return { paths, fallback: true }; // Critical requirement: fallback true
}

export async function getStaticProps({ params }) {
  const post = posts.find((p) => p.id === params.id) || null;
  return {
    props: { post },
    revalidate: 300,
  };
}
