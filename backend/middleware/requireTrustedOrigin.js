export function requireTrustedOrigin(req, res, next) {
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const origin = req.get('Origin');

    if (!origin || origin !== process.env.FRONTEND_ORIGIN) {
        return res.status(403).send({
            errorMessage: 'Untrusted request origin'
        });
    }

    next();
}
