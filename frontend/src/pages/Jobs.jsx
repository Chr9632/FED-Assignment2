import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

export default function Jobs({ title }) {
    const [jobs, setJobs] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadJobs() {
            try {
                const data = await apiRequest("/Jobs");
                setJobs(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadJobs();
    }, []);

    return (
        <div>
            <h1>{title}</h1>

            {loading && <p>Loading jobs...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && jobs.length === 0 && (
                <p>No jobs found.</p>
            )}

            {jobs.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Job ID</th>
                            <th>Customer</th>
                            <th>Start date</th>
                            <th>Days</th>
                            <th>Location</th>
                            <th>Comments</th>
                            <th>Models</th>
                        </tr>
                    </thead>

                    <tbody>
                        {jobs.map(job => (
                            <tr key={job.jobId}>
                                <td>{job.jobId}</td>
                                <td>{job.customer}</td>
                                <td>
                                    {new Date(job.startDate)
                                        .toLocaleDateString("da-DK")}
                                </td>
                                <td>{job.days}</td>
                                <td>{job.location}</td>
                                <td>{job.comments}</td>
                                <td>
                                    {job.models?.map(model =>
                                        `${model.firstName} ${model.lastName}`
                                    ).join(", ") || "-"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}