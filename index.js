import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from 'node:readline/promises'

dotenv.config()

const ai = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout    
});

console.log("=================================")
console.log("           MY AI CHATBOT")
console.log("=================================")
console.log("Type exit to stop .\n")

async function chat() {

while(true){

    const question = await rl.question("Enter a spam: "); 


    if(question.toLowerCase()=== "exit"){
        console.log("Bot : Good Bye!");
        break;
    }

const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",
  input:  `you are an ai email spam detection system.

your task is to analyse emails and classify them into one of these categories:
1.spam
2.phishing
3.legitimate

analyse the following:
-sender information
-subject line
-email content
-suspicious links
-urgency or threating language
-requests for password or personal information
-suspicious attachments
return the result in this format:
email classification:
risk level:Low/medium/high
resons:
1
2
3
Email to analyse:
${question}`
});

console.log("Bot : " ,interaction.output_text);
console.log();
}
rl.close()
}
chat();