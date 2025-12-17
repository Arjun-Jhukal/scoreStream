export const otpEmailTemplate = (otp: string, name?: string) => {
    return `
  <!DOCTYPE html>
  <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f6f8;
          padding: 20px;
        }
        .card {
          max-width: 500px;
          background: #ffffff;
          margin: auto;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }
        .otp {
          font-size: 28px;
          font-weight: bold;
          letter-spacing: 6px;
          color: #2563eb;
          margin: 20px 0;
          text-align: center;
        }
        .footer {
          font-size: 12px;
          color: #6b7280;
          margin-top: 30px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>Hello ${name || "there"},</h2>
        <p>Use the following OTP to verify your email address:</p>

        <div class="otp">${otp}</div>

        <p>This OTP is valid for <strong>32 minutes</strong>.</p>

        <p>If you did not request this, please ignore this email.</p>

        <div class="footer">
          © ${new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </div>
    </body>
  </html>
  `;
};
