import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Welcome back </h1>
        <p>Track your career progress in one place</p>
      </div>

      <div className="dashboard-grid">

        <StatCard title="Applications" value="12" color="#2563eb" />
        <StatCard title="Skills" value="8" color="#10b981" />
        <StatCard title="DSA Solved" value="145" color="#f59e0b" />
        <StatCard title="Streak" value="7" color="#ef4444" />

      </div>

    </div>
  );
}