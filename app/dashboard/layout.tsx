export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <div className="layout-shell">
        <aside className="sidebar">
          <h3>Sidebar</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.35rem" }}>
            <li>Hồ sơ</li>
            <li>Cài đặt</li>
            <li>Bảo mật</li>
          </ul>
        </aside>
        <div>{children}</div>
      </div>
    </main>
  );
}
