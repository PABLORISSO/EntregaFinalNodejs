import jwt from "jsonwebtoken";
import "dotenv/config";

const secretKey = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token no enviado"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Formato de token inválido"
    });
  }

  jwt.verify(token, secretKey, (err) => {
    if (err) {
      return res.status(403).json({
        message: "Token inválido o expirado"
      });
    }

    next();
  });
};