import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";
import { getModelId } from "../services/auth";

export default function AddExpense({ token }) {
    const [jobs, setJobs] = useState([]);

    const initialForm = {
        jobId: "",
        date: "",
        text: "",
        amount: ""
    };

    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadJobs() {
            try {
                const data = await apiRequest("/Jobs");
                setJobs(data);
            } catch (error) {
                setError(error.message);
            }
        }

        loadJobs();
    }, []);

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
            const modelId = getModelId(token);

            if (!modelId) {
                throw new Error("Model ID not found in token");
            }

            await apiRequest("/Expenses", "POST", {
                modelId: Number(modelId),
                jobId: Number(form.jobId),
                date: form.date + "T00:00:00",
                text: form.text,
                amount: Number(form.amount)
            });

            setMessage("Expense added successfully!");
            setForm(initialForm);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Add Expense</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Select job</label>

                    <select
                        name="jobId"
                        value={form.jobId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select a job</option>

                        {jobs.map(job => (
                            <option
                                key={job.jobId}
                                value={job.jobId}
                            >
                                {job.customer} - {job.location}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <input
                        name="text"
                        value={form.text}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Amount</label>
                    <input
                        type="number"
                        name="amount"
                        value={form.amount}
                        onChange={handleChange}
                        min="0.01"
                        step="0.01"
                        required
                    />
                </div>

                <button type="submit">
                    Add Expense
                </button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}