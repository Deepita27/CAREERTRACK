
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddApplication() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        company: "",
        role: "",
        location: "",
        status: "Applied",
        applicationDate: "",
        notes: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/applications", formData);
            alert("Application added successfully!");
            navigate("/applications");

        } catch (error) {
    console.error("Error adding application:", error);

    const responseData = error.response?.data;

    if (responseData?.errors?.length > 0) {
        const messages = responseData.errors
            .map((item) => item.msg)
            .join("\n");

        alert(messages);
    } else {
        alert(
            responseData?.message ||
            "Unable to connect to the server. Please try again."
        );
    }
}
    };

    return (
        <div className="page-container">
            <div className="form-card">
                <h1>Add Job Application</h1>

                <form onSubmit={handleSubmit}>

                    <label>Company Name</label>
                    <input
                        type="text"
                        name="company"
                        placeholder="Enter company name"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        maxLength={100}
                    />

                    <label>Job Role</label>
                    <input
                        type="text"
                        name="role"
                        placeholder="Enter job role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                        maxLength={100}
                    />

                    <label>Location</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="Enter location"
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
                        placeholder="Enter additional notes..."
                        value={formData.notes}
                        onChange={handleChange}
                        maxLength={1000}
                    />

                    <button type="submit">
                        Add Application
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddApplication;
