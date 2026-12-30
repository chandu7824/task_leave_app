
import type { Request, Response } from 'express';
import {
    createLeaveService,
    getLeavesService,
    reviewLeaveService
} from '../services/leaveServices.js';

import { createLog } from '../services/logServices.js';

export const createLeave = async (
    req: Request,
    res: Response
) => {
    try {
        const { leave_type, start_date, end_date, reason} = req.body;

        if(!leave_type || !start_date || !end_date || !reason) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if(new Date(start_date) > new Date(end_date)) {
            return res.status(400).json({
                success: false,
                message: "Start date cannot be after end date"
            });
        }
        const result = await createLeaveService(
            req.session.user!.userId,
            leave_type,
            start_date,
            end_date,
            reason
        );

        try{
            await createLog({
                userId: req.session.user!.userId,
                action: "LEAVE_CREATED",
                description: `Leave created for user_id: ${result.user_id}, leave_type: ${result.leave_type}, start_date: ${result.start_date}, end_date: ${result.end_date}, reason: ${result.reason}`
            });
        }catch(error) {
            console.error("Error creating leave log:", error);
        }

        return res.status(201).json({
            success: true,
            message: "Leave created successfully",
            leave: result
        });


    }catch(error) {
        console.error("Create Leave Error:", error);

        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Failed to create leave"
        });
    }
}

export const getLeaves = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = req.query.user_id ? parseInt(req.query.user_id as string, 10) : null;

        const leaves = await getLeavesService(userId);

        try {
            await createLog({
                userId: req.session.user!.userId,
                action: "LEAVES_RETRIEVED",
                description: `Leaves retrieved for user_id: ${userId}`
            });
        } catch (logError) {
            console.error("Error creating leave log:", logError);
        }

        return res.status(200).json({
            success: true,
            leaves
        });

    } catch (error) {
        console.error("Get Leaves Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve leaves"
        });
    }
}

export const updateLeave = async(
    req: Request,
    res: Response   
) => {
    try{
        
        const rawId = req.params.id;

        // console.log("Raw ID:", rawId);
        // console.log("Type:", typeof rawId);
        // console.log("JSON:", JSON.stringify(rawId));
        // console.log("Character codes:", typeof rawId === "string" ? [...rawId].map(char => char.charCodeAt(0)) : []);

        const leave_id = Number(rawId);

        // console.log("Converted ID:", leave_id);

        const {status, remarks} = req.body;

        const reviewerId = req.session.user!.userId;


        if (!leave_id || !Number.isInteger(leave_id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid leave ID"
            });
        }

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Valid status is required"
            });
        }

        const result = await reviewLeaveService(leave_id, reviewerId, status, remarks);

        try{
            await createLog({
                userId: req.session.user!.userId,
                action: "LEAVE_REVIEWED",
                description: `Leave reviewed for leave_id: ${result.leave_id}, status: ${result.status}, remarks: ${result.remarks}`
            });
        }catch(error) {
            console.error("Error creating leave review log:", error);
        }
    } catch(error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update leave"
        });
    }
}