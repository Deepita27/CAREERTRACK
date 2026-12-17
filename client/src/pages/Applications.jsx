
import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Applications() {
    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [status, setStatus] = useState("");
    const [sortBy, setSortBy] = useState("createdAt");
    const [order, setOrder] = useState("desc");
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Debounce search input by 300 milliseconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    // Fetch applications whenever filters or sorting change
    useEffect(() => {
        const fetchApplications = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get("/applications", {
                    params: {
                        search: debouncedSearch,
                        status,
                        sortBy,
                        order
                    }
                });

                setApplications(response.data.data);

            } catch (error) {
                setError(
    error.response?.data?.message ||
    "Unable to load applications. Please try again."
);
                console.error("Error fetching applications:", error);

            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, [debouncedSearch, status, sortBy, order]);

    // Delete an application
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            await API.delete(`/applications/${id}`);

            setApplications((prevApplications) =>
                prevApplications.filter((app) => app._id !== id)
            );

            alert("Application deleted successfully!");

        } catch (error) {
            console.error("Error deleting application:", error);
            alert(
    error.response?.data?.message ||
    "Failed to delete application. Please try again."
);

        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="page-container">
            <h1>My Applications</h1>

            {/* Search */}
            <input
                type="text"
                placeholder="Search company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Filter by status */}
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
            </select>

            {/* Sort applications */}
            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
            >
                <option value="createdAt">Recently Added</option>
                <option value="applicationDate">Application Date</option>
                <option value="company">Company Name</option>
            </select>

            {/* Sort order */}
            <select
                value={order}
                onChange={(e) => setOrder(e.target.value)}
            >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
            </select>

            {/* Loading, error, empty, and application list states */}
            {loading ? (
                <p>Loading applications...</p>
            ) : error ? (
                <p>{error}</p>
            ) : applications.length === 0 ? (
                <p>No applications found.</p>
            ) : (
                applications.map((app) => (
                    <div key={app._id} className="application-card">
                        <div className="application-header">
                            <div>
                                <h3>{app.company}</h3>
                                <p className="application-role">
                                    {app.role}
                                </p>
                            </div>

                            <span
                                className={`status-badge ${app.status.toLowerCase()}`}
                            >
                                {app.status}
                            </span>
                        </div>

                        <p className="application-location">
                            Location: {app.location || "Not specified"}
                        </p>

                        <button
                            onClick={() =>
                                navigate(`/applications/edit/${app._id}`)
                            }
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(app._id)}
                            disabled={deletingId === app._id}
                        >
                            {deletingId === app._id
                                ? "Deleting..."
                                : "Delete"}
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Applications;
