const BASE_URL = "/api";

export async function apiRequest(endpoint, method = "GET", body = null) {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const options = {
        method: method,
        headers: headers
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, options);

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();

    if (!text) {
        return null;
    }

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

export async function login(email, password) {
    const response = await apiRequest("/Account/login", "POST", {
        email,
        password
    });

    const token = typeof response === "string"
        ? response
        : response?.jwt;

    if (!token) {
        throw new Error("No token received");
    }

    localStorage.setItem("token", token);

    return token;
}

export function logout() {
    localStorage.removeItem("token");
}