
import type { Request, Response } from "express";
import { getEmployeeDashboardService } from "../services/dashboardServices.js";

export const getEmployeeDashboard = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = req.session.user!.userId;

        const dashboard = await getEmployeeDashboardService(userId);

        return res.status(200).json({
            success: true,
            dashboard
        });

    } catch (error) {
        console.error("Employee dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch employee dashboard"
        });
    }
};
