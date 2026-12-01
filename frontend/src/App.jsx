import { useState, useEffect } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import CreateModel from "./pages/CreateModel";
import CreateManager from "./pages/CreateManager";
import CreateJob from "./pages/CreateJob";
import Jobs from "./pages/Jobs";
import AddModelToJob from "./pages/AddModelToJob";
import RemoveModelFromJob from "./pages/RemoveModelFromJob";
import Expenses from "./pages/Expenses";
import AddExpense from "./pages/AddExpense";


import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import { logout } from "./services/api";
import { getRole, decodeToken } from "./services/auth";

import "./App.css";

export default function App() {
    const [token, setToken] = useState(() => {
        const savedToken = localStorage.getItem("token");
        const payload = decodeToken(savedToken);

        if (!payload || payload.exp * 1000 <= Date.now()) {
            localStorage.removeItem("token");
            return null;
        }

        return savedToken;
    });

    function handleLogin(newToken) {
        setToken(newToken);
    }

    function handleLogout() {
        logout();
        setToken(null);
    }

    useEffect(() => {
        if (!token) {
            return;
        }

        const payload = decodeToken(token);
        const remainingTime = payload.exp * 1000 - Date.now();

        const timeout = setTimeout(() => {
            logout();
            setToken(null);
        }, Math.max(0, remainingTime));

        return () => clearTimeout(timeout);
    }, [token]);

    const activeToken = token;

    return (
        <BrowserRouter>

            <Navbar
                token={activeToken}
                onLogout={handleLogout}
            />

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={
                        activeToken
                            ? <Navigate to="/home" replace />
                            : <Login onLogin={handleLogin} />
                    }
                />

                <Route
                    path="/home"
                    element={
                        <ProtectedRoute token={activeToken}>
                            <div>
                                <h1>Welcome!</h1>
                                <p>You are logged in as {getRole(activeToken)}.</p>
                            </div>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-model"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <CreateModel />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-manager"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <CreateManager />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-job"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <CreateJob />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/jobs"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <Jobs title="All Jobs" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-jobs"
                    element={
                        <ProtectedRoute token={activeToken} role="Model">
                            <Jobs title="My Jobs" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-model"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <AddModelToJob />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/remove-model"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <RemoveModelFromJob />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/expenses"
                    element={
                        <ProtectedRoute token={activeToken} role="Manager">
                            <Expenses />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-expense"
                    element={
                        <ProtectedRoute token={activeToken} role="Model">
                            <AddExpense token={activeToken} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/home" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}