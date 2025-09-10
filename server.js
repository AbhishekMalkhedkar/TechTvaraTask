import express from 'express'
import dotenv from 'dotenv';
import { GoogleGenAI } from "@google/genai";
dotenv.config();
import supabase from './config/db.js';
import InterviewRouter from './routes/Interview_Tests.js';

const app = express();
const ai = new GoogleGenAI({});

app.use(express.json());
app.use('/', InterviewRouter);


//Task - 2
app.post('/ask-gemini', async (req, res) => {
    const { prompt } = req.body;

    try{
        const response = await ai.models.generateContent({
                model: "gemini-2.0-flash",
                contents: prompt,
        });
        console.log(response.text);
        
        res.json({answer : response.text});




    }catch(err){
        console.log(err);
        res.status(500).json({
            message : 'Something went wrong'
        })
    }
});






app.listen(process.env.port, () => {
    console.log(`Server Connected to ${process.env.port}`);
    
})

