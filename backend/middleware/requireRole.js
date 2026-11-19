export function requireRole(requiredRole) {
    return function (req, res, next) {
        if (req.user.role !== requiredRole) {
            return res.status(403).send({
                errorMessage: 'Forbidden'
            });
        }

        next();
    };
}
