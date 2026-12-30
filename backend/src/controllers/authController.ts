
import type { Request, Response } from "express";
import { loginService } from "../services/authServices.js";
import { createLog } from "../services/logServices.js";

export const loginController = async (
    req : Request,
    res : Response
) => {

    try {
        const {userName, password} = req.body;

        if(userName === "" || password === ""){
            return res.status(400).json({
                success:false,
                message: "Username and password cannot be empty"
            });
        }

        const result = await loginService({userName, password});

        if(!result.success){
            return res.status(401).json(result)
        };

        req.session.user = {
            userId : result.user!.userId,
            username: result.user!.username,
            role: result.user!.role
        }
        
        await new Promise<void>((resolve, reject) => {
            req.session.save((error) => {
                if(error) reject(error)
                else resolve();
            })
        })

        console.log("Login session:", req.session);
        console.log("Login session ID:", req.sessionID);

        try {
            await createLog({
                userId: result.user!.userId,
                action: "LOGIN",
                description: `${result.user!.username} logged in successfully`
            })
        } catch (logError) {
            console.error(`Login logging error: ${logError}`)
        }

        return res.status(200).json(result);
    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        })

    }
}


export const logoutController = async (
    req: Request,
    res: Response
) => {
    try {
        const currentUser = req.session.user;

        req.session.destroy(async (error) => {

            if (error) {
                console.error("Session destruction failed:", error);

                return res.status(500).json({
                    success: false,
                    message: "Unable to logout"
                });
            }

            res.clearCookie("connect.sid", {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/"
            });

            try {
                await createLog({
                    userId: currentUser!.userId,
                    action: "LOGOUT",
                    description: `${currentUser!.username} logged out successfully`
                });
            } catch (logError) {
                console.error("Logout logging failed:", logError);
            }

            return res.status(200).json({
                success: true,
                message: "Logged out successfully"
            });
        });

    } catch (error) {
        console.error("Logout error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to logout"
        });
    }
};


export const getCurrentUser = async (
    req: Request,
    res: Response,
) => {
    return res.status(200).json({
        success: true,
        user: req.session.user ?? null
    })
}