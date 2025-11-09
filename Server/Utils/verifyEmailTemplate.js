const verificationEmail =(name ,otp) =>{
//   return `
//    <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Email Verification</title>
//     <style>
//         body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 0;
//             background-color: #f4f4f4;
//             color: #333;
//         }
//         .container {
//             max-width: 600px;
//             margin: 20px auto;
//             background-color: #fff;
//             padding: 20px;
//             border-radius: 8px;
//             box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
//         }
//         .header {
//             text-align: center;
//             padding-bottom: 20px;
//             border-bottom: 1px solid #eee;
//         }
//         .header h1 {
//             color: #333;
//         }
//         .content {
//             padding: 20px 0;
//             text-align: center;
//         }
//         .otp {
//             font-size: 24px;
//             font-weight: bold;
//             color: #007bff;
//             margin: 20px 0;
//         }
//         .footer {
//             text-align: center;
//             font-size: 14px;
//             color: #777;
//             margin-top: 20px;
//             padding-top: 10px;
//             border-top: 1px solid #eee;
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             <h1> hi ${name} verify your email   </h1>
//         </div>
//         <div class="content">
//             <p>Thank you for registering with Spicez Gold. Please use the OTP below to verify your email address:</p>
//             <div class="otp">${otp}</div>
//             <p>If you didn't create an account, you can safely ignore this email.</p>
//         </div>
//         <div class="footer">
//             <p>&copy; 2024 Spicez Gold. All rights reserved.</p>
//         </div>
//     </div>
// </body>
// </html> 
//   `


return`
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Verify your email</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    /* General reset for email clients */
    body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0; mso-table-rspace:0; }
    img { -ms-interpolation-mode:bicubic; }
    img { border:0; height:auto; line-height:100%; outline:none; text-decoration:none; }
    body { margin:0; padding:0; width:100% !important; height:100% !important; background-color:#f4f6fb; font-family: 'Helvetica Neue', Arial, sans-serif; }

    /* Container */
    .email-wrap { width:100%; background-color:#f4f6fb; padding:30px 16px; }
    .email-body { max-width:640px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(17,24,39,0.08); }

    /* Header */
    .hero {
     background: linear-gradient(135deg, #ff5252 0%, #ff7b00 100%);
      padding:28px 24px;
      color:#fff;
      text-align:center;
    }
    .logo {
      width:64px; height:64px; border-radius:12px; display:inline-block; background:rgba(255,255,255,0.12);
      line-height:64px; font-weight:700; font-size:20px;
      margin-bottom:12px;
    }
    .hero h1 { margin:0; font-size:20px; font-weight:700; letter-spacing:-0.2px; }
    .hero p { margin:8px 0 0; font-size:14px; opacity:0.95; }

    /* Content */
    .content { padding:28px 30px 24px; color:#0f1724; text-align:center; }
    .greeting { font-size:16px; margin:0 0 10px; }
    .lead { font-size:14px; margin:0 0 18px; color:#4b5563; line-height:1.5; }

    /* OTP box */
    .otp-wrap { display:flex; justify-content:center; gap:10px; margin:18px 0 22px; flex-wrap:wrap; }
    .otp-box {
      min-width:56px; padding:12px 14px; border-radius:10px; background:#f7f9ff;
      font-size:20px; font-weight:700; color:#111827; box-shadow: 0 2px 6px rgba(15,23,42,0.06);
      border:1px solid rgba(99,102,241,0.08);
    }

    /* CTA */
    .btn {
      display:inline-block; text-decoration:none; padding:12px 22px; border-radius:10px;
      background: linear-gradient(90deg,#4f46e5,#06b6d4); color:#fff; font-weight:700;
      box-shadow:0 8px 18px rgba(79,70,229,0.18);
      margin-top:4px;
    }
    .fallback { margin-top:16px; font-size:13px; color:#6b7280; }

    /* Footer */
    .footer { padding:18px 24px; border-top:1px solid #f1f5f9; text-align:center; font-size:13px; color:#8b93a7; }
    .small { font-size:12px; color:#99a0b2; }

    /* Responsive */
    @media (max-width:420px) {
      .otp-box { min-width:48px; padding:10px 12px; font-size:18px; }
      .hero { padding:20px 16px; }
      .content { padding:20px 18px; }
    }

    /* Preheader hide */
    .preheader { display:none !important; visibility:hidden; opacity:0; color:transparent; height:0; width:0; }
  </style>
</head>
<body>
  <!-- Preheader text (will appear in inbox preview) -->
  <div class="preheader">Your verification code for Spicez Gold — use it to confirm your email</div>

  <table class="email-wrap" cellpadding="0" cellspacing="0" role="presentation" width="100%">
    <tr>
      <td align="center">
        <table class="email-body" cellpadding="0" cellspacing="0" role="presentation" width="100%">
          <tr>
            <td class="hero" align="center">
              <div class="logo">EC</div>
              <h1>Verify your email</h1>
              <p>Welcome to <strong>Ecamp Store</strong> — secure your account with a quick verification.</p>
            </td>
          </tr>

          <tr>
            <td class="content">
              <p class="greeting">Hi <strong>${name}</strong>,</p>
              <p class="lead">Thanks for signing up! Enter the one-time passcode (OTP) below to verify your email address. The code expires in <strong>4 minutes</strong>.</p>

              <!-- OTP display -->
              <div class="otp-wrap" role="presentation" aria-label="Your verification code">
                <div class="otp-box" style="letter-spacing:2px;">${otp}</div>
              </div>

              <!-- CTA Button: include verifyUrl from backend if available -->
             

              <p class="fallback">Or enter the OTP manually in the app: <strong>${otp}</strong></p>

              <p class="small" style="margin-top:18px;">
                Didn't request this? You can ignore this email — your account will remain secure.
              </p>
            </td>
          </tr>

          <tr>
            <td class="footer">
              <div>&copy; <span id="year"></span> Ecamp Store. All rights reserved.</div>
              <div class="small">Need help? Reply to this email or contact support@ecampstore.com</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>

  <script>
    // Set current year (script will run in clients that allow it — safe fallback in backend if needed)
    (function(){ try { document.getElementById('year').textContent = new Date().getFullYear(); } catch(e){} })();
  </script>
</body>
</html>

`
}

export default verificationEmail