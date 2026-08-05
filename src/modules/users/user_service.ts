import crypto from "crypto";
import bcrypt from "bcrypt"
import UserRepository from "./user_repository";
import UserEntity from "./user_model";

export default class UserService{
    static async createUserService(
        name : string,
        mobile : string,
        email : string,
        password : string,
    ){
        // checl if email exists
        const emailExist = await UserRepository.checkEmailExist(email);

        if(emailExist){
            throw new Error("Email Already Exist")
        }

        // check if mobile number exist 
        const checkMobile = await UserRepository.checkMobileNumberExist(mobile)

        if(checkMobile){
            throw new Error("Mobile number already exist")
        }

        const hashedPass = await bcrypt.hash(password,10)

        const user = new UserEntity({
            user_generated_id : crypto.randomUUID(),
            name,
            mobile,
            email,
            password : hashedPass,
            createdAt : new Date(), 
            updatedAt : new Date()
        });

        return await UserRepository.createUser(user)
    }
}