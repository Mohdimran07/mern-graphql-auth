const requireAuth = (user) => {
    if (!user) {
        throw new Error("unauthorized")
    }

    return user;
}

const requireAdmin = (user) => {
    if (!user) {
        throw new Error("unauthorized")
    }
    if (user.role !== "ADMIN") {
        throw new Error("Forbidden: Admin access required");
    }

    return user;
}

export { requireAdmin, requireAuth }