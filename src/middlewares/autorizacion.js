
export function RolDeAutorizacion(requiredRole) {
    return (req, res, next) => {
        const user = req.user || req.session.user;
        if (!user) return res.status(401).json({ error: "No autenticado" });
        if (user.role !== requiredRole) return res.status(403).json({ error: "No autorizado" });
        next();
    };
}