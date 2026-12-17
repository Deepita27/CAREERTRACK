
import { useState, useEffect } from "react";
import API from "../services/api";

function Dashboard() {
    const [stats, setStats] = useState({
        total: 0,
        applied: 0,
        interview: 0,
        selected: 0,
        rejected: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get("/applications/stats");
                setStats(response.data.data);
            } catch (error) {
                console.error("Error fetching statistics:", error);
                setError("Unable to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        { title: "Total Applications", value: stats.total, color: "blue" },
        { title: "Applied", value: stats.applied, color: "purple" },
        { title: "Interviews", value: stats.interview, color: "orange" },
        { title: "Selected", value: stats.selected, color: "green" },
        { title: "Rejected", value: stats.rejected, color: "red" }
    ];

    return (
        <div className="page-container">
            <h1>Welcome to CareerTrack</h1>
            <p className="dashboard-subtitle">
                Track your job applications and monitor your career progress.
            </p>

            {loading ? (
                <p>Loading dashboard...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <div className="stats-grid">
                    {statCards.map((card) => (
                        <div
                            className={`stat-card ${card.color}`}
                            key={card.title}
                        >
                            <p>{card.title}</p>
                            <h2>{card.value}</h2>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;
