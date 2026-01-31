import AuthGuard from "../components/AuthGuard";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <h1 className="text-2xl font-bold">Dashboard</h1>
    </AuthGuard>
  );
}
