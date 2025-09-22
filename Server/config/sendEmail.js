import {sendEmail} from "./emailService.js";

const sendEmailFun = async(to,subject,html,text)=>{
    const result = await sendEmail(to,subject,html,text);
    if(result.success){
return true;
    }else {
        return false;}
}
export default sendEmailFun