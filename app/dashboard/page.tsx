import Settings from "./Settings";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function DashboardPage() {
  await wait(400); // simulate fetch delay
  const profile = {
    name: "Nguyen Van A",
    role: "Analyst",
    email: "user@example.com",
  };
  return (
    <div>
      <div className="card">
        <h1>Dashboard (App Router)</h1>
        <p className="muted">Server Component + simulated data fetch</p>
        <div className="section">
          <h3>Hồ sơ người dùng</h3>
          <p>{profile.name}</p>
          <p className="muted">{profile.role} · {profile.email}</p>
        </div>
      </div>
      <Settings />
    </div>
  );
}
