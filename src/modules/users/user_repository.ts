import { MongoClient } from "mongodb";
import UserEntity from "./user_model";
import { getClient } from "../../config/db";

export default class UserRepository {
  // create user
  static async createUser(user: UserEntity) {
    const client : MongoClient = await getClient();
    return await client.db("master").collection("users").insertOne(user)
  }

//   chek email exist
static async checkEmailExist(email : string){
    const client : MongoClient = await getClient()

   return await client.db("master").collection("users").findOne({email})
}

// check mobile number exist
static async checkMobileNumberExist(mobile : string){
    const client : MongoClient = await getClient()

   return await client.db("master").collection("users").findOne({mobile})
}

// get user by email
static async getUserByEmail(email : string){
    const client : MongoClient = await getClient()
  return await  client.db("master").collection("users").findOne({email})
}

// get user by generated id
  static async getUserByIdRepository(user_generated_id: string) {
    const client: MongoClient = await getClient();
    return await client
      .db("master")
      .collection("users")
      .findOne({ user_generated_id });
  }

// update user 
  static async updateUserRepository(
    user_generated_id: string,
    payload: any,
  ) {
    const client: MongoClient = await getClient();

    const result = await client
      .db("master")
      .collection("users")
      .updateOne(
        { user_generated_id },
        { $set: payload },
      );

    return result.matchedCount > 0;
  }

}