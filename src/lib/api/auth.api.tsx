import "server-only";

import { LoginFields } from "../types/auth";
import Jwt from "jsonwebtoken";

export async function loginBackend(LoginFields: LoginFields) {
  try {
    const token = Jwt.sign(
      {
        email: LoginFields.email,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: 60 * 60 * 24 * Number(process.env.JWT_EXPIRY),
      }
    );
    return token;
  } catch (error) {
    console.log(error);
    throw new Error((error as Error).message);
  }
}
