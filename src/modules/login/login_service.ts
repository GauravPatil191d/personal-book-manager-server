import crypto from "crypto";
import bcrypt from "bcrypt";
import UserRepository from "../users/user_repository";
import LoginRepository from "./login_repository";
import JWT from "../../utility/jwt";
import LoginEntity from "./login_model";

export default class LoginService{
    // login user
    static async loginService(email : string , password : string){
        const user = await LoginRepository.getUserByEmail(email);

        if(!user){
            throw new Error("User not found :/")
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        )

        if(!isPasswordCorrect){
            throw new Error("Password is Invalid !!!")
        }

        // generate the jwt token
        const token = JWT.generateToken(
            user.user_generated_id,
        )
        const login = new LoginEntity({
            session_generated_id : crypto.randomUUID(),
            user_generated_id : user.user_generated_id,
            jwt_token : token,
            login_time : new Date(),
            logout_time : undefined,
            is_active : true
        })

        await LoginRepository.createLoginSession(login)

        return {
            token,
            user
        }
    }
    
    // logout user
    static async logoutService(jwt_token : string){
        const result = await LoginRepository.logoutSession(jwt_token)

        if(result.modifiedCount === 0){
            throw new Error("Session not found")
        }

        return result
    }
     
}