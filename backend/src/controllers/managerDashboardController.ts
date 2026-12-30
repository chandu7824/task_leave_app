
import type { Request, Response } from "express";
import { getManagerDashboardService } from "../services/managerDashboardServices.js";

export const getManagerDashboard = async (
    req: Request,
    res: Response
) => {
    try {
        const dashboard = await getManagerDashboardService();

        return res.status(200).json({
            success: true,
            dashboard
        });

    } catch (error) {
        console.error("Manager dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch manager dashboard"
        });
    }
};
