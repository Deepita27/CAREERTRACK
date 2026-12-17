
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditApplication() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        company: "",
        role: "",
        location: "",
        status: "Applied",
        applicationDate: "",
        notes: ""
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch existing application details
    useEffect(() => {
        const fetchApplication = async () => {
            try {
                const response = await API.get(`/applications/${id}`);
                const application = response.data.data;

                setFormData({
                    company: application.company || "",
                    role: application.role || "",
                    location: application.location || "",
                    status: application.status || "Applied",
                    applicationDate: application.applicationDate
                        ? new Date(application.applicationDate)
                            .toISOString().split("T")[0]
                        : "",
                    notes: application.notes || ""
                });

            } catch (error) {
                console.error("Error fetching application:", error);
                setError("Unable to load application details.");

            } finally {
                setLoading(false);
            }
        };

        fetchApplication();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update application
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/applications/${id}`, formData);

            alert("Application updated successfully!");
            navigate("/applications");

        } catch (error) {
            console.error("Error updating application:", error);
            alert(
                error.response?.data?.message ||
                "Failed to update application. Please try again."
            );
        }
    };

    if (loading) {
        return <div className="page-container"><p>Loading application...</p></div>;
    }

    if (error) {
        return <div className="page-container"><p>{error}</p></div>;
    }

    return (
        <div className="page-container">
            <div className="form-card">
                <h1>Edit Job Application</h1>

                <form onSubmit={handleSubmit}>

                    <label>Company Name</label>
                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        maxLength={100}
                    />

                    <label>Job Role</label>
                    <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                        maxLength={100}
                    />

                    <label>Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        maxLength={100}
                    />

                    <label>Application Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <label>Application Date</label>
                    <input
                        type="date"
                        name="applicationDate"
                        value={formData.applicationDate}
                        onChange={handleChange}
                        required
                    />

                    <label>Additional Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        maxLength={1000}
                    />

                    <button type="submit">
                        Save Changes
                    </button>

                </form>
            </div>
        </div>
    );
}

export default EditApplication;
