import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

export default function RemoveModelFromJob() {
    const [jobs, setJobs] = useState([]);

    const [jobId, setJobId] = useState("");
    const [modelId, setModelId] = useState("");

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

    const selectedJob = jobs.find(
        job => String(job.jobId) === jobId
    );

    const models = selectedJob?.models || [];

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        try {
            await apiRequest(
                `/Jobs/${jobId}/model/${modelId}`,
                "DELETE"
            );

            setMessage("Model removed from job successfully!");

            const updatedJobs = await apiRequest("/Jobs");
            setJobs(updatedJobs);

            setModelId("");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Remove Model from Job</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Select job</label>

                    <select
                        value={jobId}
                        onChange={(e) => {
                            setJobId(e.target.value);
                            setModelId("");
                        }}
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
                        disabled={!jobId || models.length === 0}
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

                {jobId && models.length === 0 && (
                    <p>No models assigned to this job.</p>
                )}

                <button
                    type="submit"
                    disabled={!jobId || !modelId}
                >
                    Remove Model from Job
                </button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}