import dotenv from 'dotenv'
import express from 'express'
import { GoogleGenAI } from '@google/genai';

dotenv.config()

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/chat', async (req, res) => {
    const ai = new GoogleGenAI({
        vertexai: true,
        project: process.env.GOOGLE_PROJECT_ID,
        location: process.env.GOOGLE_LOCATION,
    });

    const start = Date.now();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Why is the sky blue?',
      config: {
        thinkingConfig: {
            thinkingBudget: 0,
        },
      },
    });
    const timeTaken = Date.now() - start;
    console.log(`Time taken: ${timeTaken}ms`);
    console.log(response.text);
    
    res.send(response.text)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})