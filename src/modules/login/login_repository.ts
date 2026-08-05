import { MongoClient } from "mongodb";
import { getClient } from "../../config/db";
import LoginEntity from "./login_model";

export default class LoginRepository{

    // get user by email
      static async getUserByEmail(email: string) {
    const client: MongoClient = await getClient();
    return await client.db("master").collection("users").findOne({ email });
  }

//   create login session
static async createLoginSession(login : LoginEntity){
    const client : MongoClient = await getClient()
    return await client.db("master").collection("session_logs").insertOne(login)
}

// get session by token
static async getSessionByToken(jwt_token : string){
    const client : MongoClient = await getClient()
    return await client.db("master").collection("session_logs").findOne({jwt_token,is_active:true})
}

// logout session
static async logoutSession(jwt_token : string){
    const client : MongoClient =await getClient()
    return await client.db("master").collection("session_logs").updateOne({jwt_token},{
        $set:{
            is_active : false,
            logout_time : new Date()
        }
    })
}
}