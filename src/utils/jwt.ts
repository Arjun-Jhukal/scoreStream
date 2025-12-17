import crypto from "crypto";
import dotenv from "dotenv";
import jwt, { SignOptions } from "jsonwebtoken";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;
const ACCESS_TOKEN_EXPIRES_IN = process.env.JWT_ACCESS_TOKEN_EXPIRES_IN as string;
const REFRESH_TOKEN_EXPIRES_IN = process.env.JWT_REFRESH_TOKEN_EXPIRES_IN as string;


export const signJwt = (
    payload: string | object,
    keyName: "accessToken" | "refreshToken" = "accessToken"
): string => {

    const expirationEnv = keyName === "refreshToken"
        ? REFRESH_TOKEN_EXPIRES_IN
        : ACCESS_TOKEN_EXPIRES_IN;


    const expiresIn = isNaN(Number(expirationEnv))
        ? expirationEnv
        : Number(expirationEnv);

    const options: SignOptions = {
        expiresIn: expiresIn as SignOptions['expiresIn'],
        algorithm: "HS256",
    };

    return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyJwt = (token: string) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null;
    }
};

export const generateToken = (len = 48) => {
    return crypto.randomBytes(len).toString("hex");
};