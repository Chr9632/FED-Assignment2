import { useState } from "react";
import { apiRequest } from "../services/api";

export default function CreateJob() {
    const initialForm = {
        customer: "",
        startDate: "",
        days: "",
        location: "",
        comments: ""
    };

    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        try {
            await apiRequest("/Jobs", "POST", {
                ...form,
                startDate: form.startDate + "T00:00:00",
                days: Number(form.days)
            });

            setMessage("Job created successfully!");
            setForm(initialForm);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Create Job</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Customer</label>
                    <input
                        name="customer"
                        value={form.customer}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Start date</label>
                    <input
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Number of days</label>
                    <input
                        type="number"
                        name="days"
                        value={form.days}
                        onChange={handleChange}
                        min="1"
                        required
                    />
                </div>

                <div>
                    <label>Location</label>
                    <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Comments</label>
                    <textarea
                        name="comments"
                        value={form.comments}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">
                    Create Job
                </button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}