import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

export default function Expenses() {
    const [jobs, setJobs] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [jobId, setJobId] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const jobsData = await apiRequest("/Jobs");
                const expensesData = await apiRequest("/Expenses");

                setJobs(jobsData);
                setExpenses(expensesData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    const filteredExpenses = expenses.filter(
        expense => String(expense.jobId) === jobId
    );

    const total = filteredExpenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    return (
        <div>
            <h1>View Expenses</h1>

            {loading && <p>Loading expenses...</p>}

            <div>
                <label>Select job</label>

                <select
                    value={jobId}
                    onChange={(e) => setJobId(e.target.value)}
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

            {!loading && !error && jobId &&
                filteredExpenses.length === 0 && (
                    <p>No expenses found for this job.</p>
                )}

            {filteredExpenses.length > 0 && (
                <>
                    <table>
                        <thead>
                            <tr>
                                <th>Expense ID</th>
                                <th>Model ID</th>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredExpenses.map(expense => (
                                <tr key={expense.expenseId}>
                                    <td>{expense.expenseId}</td>
                                    <td>{expense.modelId}</td>
                                    <td>
                                        {new Date(expense.date)
                                            .toLocaleDateString("da-DK")}
                                    </td>
                                    <td>{expense.text}</td>
                                    <td>
                                        {Number(expense.amount).toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <h3>Total: {total.toFixed(2)}</h3>
                </>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}