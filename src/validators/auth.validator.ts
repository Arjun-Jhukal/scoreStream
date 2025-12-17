import z from "zod";
import { validate } from "../utils/validate";

export const registerSchema = z.object({
    email: z
        .string({ error: "Email is required" })
        .email("Invalid email format"),

    password: z
        .string({ error: "Password is required" })
        .min(6, "Password must be at least 6 characters"),

    name: z
        .string({ error: "Name is required" })
        .min(1, "Name cannot be empty"),

    phone: z
        .string({ error: "Phone Number is required" }),

    role: z
        .string()
        .optional(),
});

export const loginSchema = z.object({
    email: z
        .string({ error: "Email is required" })
        .email("Invalid email format"),

    password: z
        .string({ error: "Password is required" })
        .min(1, "Password cannot be empty"),
});

export const otpValidatorSchema = z.object({
    email: z
        .string({ error: "Email is required" })
        .email("Invalid email format"),

    otp: z
        .string({ error: "OTP is required" })
        .length(6, "OTP must be 6 digits"),
});


export const registerValidator = validate(registerSchema);
export const loginValidator = validate(loginSchema);