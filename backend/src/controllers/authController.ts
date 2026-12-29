
import type { Request, Response } from "express";
import { loginService } from "../services/authServices.js";

export const loginController = async (
    req : Request,
    res : Response
) => {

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

    return res.status(200).json(result)
}