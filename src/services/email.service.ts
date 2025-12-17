import { transporter } from "../config/mailer";
import { otpEmailTemplate } from "../templates/otpEmail";

export const sendOtpEmail = async (
    to: string,
    otp: string,
    name?: string
) => {
    await transporter.sendMail({
        from: `"Score Stream" <${process.env.MAIL_USER}>`,
        to,
        subject: "Verify your email",
        html: otpEmailTemplate(otp, name),
    });
};
