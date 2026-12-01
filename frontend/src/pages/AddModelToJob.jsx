import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

export default function AddModelToJob() {
    const [jobs, setJobs] = useState([]);
    const [models, setModels] = useState([]);

    const [jobId, setJobId] = useState("");
    const [modelId, setModelId] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadData() {
            try {
                const jobsData = await apiRequest("/Jobs");
                const modelsData = await apiRequest("/Models");

                setJobs(jobsData);
                setModels(modelsData);
            } catch (error) {
                setError(error.message);
            }
        }

        loadData();
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        try {
            await apiRequest(
                `/Jobs/${jobId}/model/${modelId}`,
                "POST"
            );

            setMessage("Model added to job successfully!");

            setJobId("");
            setModelId("");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Add Model to Job</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Select job</label>

                    <select
                        value={jobId}
                        onChange={(e) => setJobId(e.target.value)}
                        required
                    >
                        <option value="">Select a job</option>

                        {jobs.map(job => (
                            <option
                                key={job.jobId}
                                value={job.jobId}
                            >
                                {job.customer} - {job.location}
                                {" (ID: " + job.jobId + ")"}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Select model</label>

                    <select
                        value={modelId}
                        onChange={(e) => setModelId(e.target.value)}
                        required
                    >
                        <option value="">Select a model</option>

                        {models.map(model => (
                            <option
                                key={model.modelId}
                                value={model.modelId}
                            >
                                {model.firstName} {model.lastName}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit">
                    Add Model to Job
                </button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}