export default function Home() {
  return (
    <main>
      <h1>Lab 6 Hybrid Next</h1>
      <p className="muted">Kết hợp Pages Router (blog) và App Router (dashboard).</p>
      <div className="card" style={{ marginTop: "1rem" }}>
        <ul>
          <li>Blog SSG với fallback true: /blog/[id] (Pages Router)</li>
          <li>Dashboard App Router với Server Component + Client Settings</li>
          <li>API secret bảo vệ bởi middleware x-api-key</li>
          <li>Demo tối ưu ảnh & font tại /optimize</li>
        </ul>
      </div>
    </main>
  );
}
