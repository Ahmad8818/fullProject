// import http from "http";
// import nodemailer from "nodemailer"
// import { registerUserController } from "../Controllers/userController.js";

// //Configure the SMTP transporter
// const transporter = nodemailer.createTransport({
//     host:'smtp.gmail.com',
//     port:465,
//     secure:true,
//     auth:{
//         user:process.env.EMAIL,
//         pass: process.env.EMAIL_PASS,
//     },
// });
// const sendEmail = async (to, subject, text, html)=>{
// try {
//     const info = await transporter.sendEmail({
//         from: process.env.EMAIL, //sender address 
//         to,
//         subject,
//         text,
//         html,
//     });
//     return {
//       success :true,
//        messageId:info.messageId
//     }
// } catch (error) {
//     console.error('Error sending email',error);
//     return{success:false,error:error.message}
// }
// }

// export  {sendEmail};
import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // Use SSL/TLS
    auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
    },
});


const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
            html,
        });
        
        console.log('Email sent:', info.response);
        return {
            success: true,
            messageId: info.messageId,
        };
    } catch (error) {
        console.error('Error sending email:', error);
        return {
            success: false,
            error: error.message,
        };
    }
};

export { sendEmail };
