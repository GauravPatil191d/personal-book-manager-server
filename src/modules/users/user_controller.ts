import { Request, Response } from "express";
import UserService from "./user_service";

export default class UserController{
    static async createUserController(req : Request , res : Response){
        try {
            const {
                name,
                mobile,
                email,
                password
            } = req.body

            if(
                !name ||
                !email ||
                !mobile ||
                !password
            ){
                return res.status(400).json({
                    message :"All fields are required"
                })
            }

            await UserService.createUserService(
                name,
                mobile,
                email,
                password
            )

            return res.status(201).json({
        message: "User created successfully.",
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
    }
}