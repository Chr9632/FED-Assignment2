import { Link } from "react-router-dom";
import { isManager, getRole } from "../services/auth";

export default function Navbar({ token, onLogout }) {
    if (!token) {
        return null;
    }

    return (
        <nav className="navbar">
            <h2>Model Management</h2>

            <p>Role: {getRole(token)}</p>

            <Link to="/home">Home</Link>

            {isManager(token) ? (
                <>
                    <Link to="/create-model">Create Model</Link>

                    <Link to="/create-manager">Create Manager</Link>

                    <Link to="/create-job">Create Job</Link>

                    <Link to="/add-model">Add Model to Job</Link>

                    <Link to="/remove-model">Remove Model from Job</Link>

                    <Link to="/jobs">All Jobs</Link>

                    <Link to="/expenses">View Expenses</Link>
                </>
            ) : (
                <>
                    <Link to="/my-jobs">My Jobs</Link>

                    <Link to="/add-expense">Add Expense</Link>
                </>
            )}

            <button onClick={onLogout}>Logout</button>
        </nav>
    );
}