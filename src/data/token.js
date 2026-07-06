import jwt from "jsonwebtoken";
import "dotenv/config";

const secretKey = process.env.JWT_SECRET_KEY;

export const generateToken = (userData) => {
  return jwt.sign(
    {
      id: userData.id,
      email: userData.email
    },
    secretKey,
    { expiresIn: "1h" }
  );
};