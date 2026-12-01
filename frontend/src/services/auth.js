export function decodeToken(token) {
    if (!token) {
        return null;
    }

    try {
        const base64 = token.split(".")[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        return JSON.parse(atob(base64));
    } catch {
        return null;
    }
}

export function getRole(token) {
    const payload = decodeToken(token);

    return payload?.role
        ?? payload?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
}

export function getModelId(token) {
    const payload = decodeToken(token);

    return payload?.ModelId;
}

export function isManager(token) {
    return getRole(token)?.toLowerCase() === "manager";
}