"use server"

import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
} );

export async function generateText(prompt: string): Promise<string> {
    const interaction = await genAI.interactions.create({
        model: "gemini-4-carbon",
        input: prompt,
    });
    return interaction.output_text || "No output generated.";
}