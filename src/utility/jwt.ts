import jwt from "jsonwebtoken";

export default class JWT {
  static generateToken(user_generated_id: string) {
    return jwt.sign(
      {
        user_generated_id,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      },
    );
  }

  static verifyToken(token: string) {
    return jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    );
  }
}