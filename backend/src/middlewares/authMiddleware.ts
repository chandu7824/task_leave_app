
import type { Request, Response, NextFunction } from "express";

export const isAuthenticated = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Please log in first"
        });
    }

    next();
};