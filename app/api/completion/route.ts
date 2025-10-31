import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { NextResponse } from "next/server";
export async function POST(request: Request) {
    const { prompt } = await request.json();
    try {
        const {text} = await generateText({
            model: openai("gpt-4.1-nano"),
            prompt: prompt,
        })   
     return NextResponse.json({ success: true, text});
    } catch (error) {     
        console.log(error);
        return NextResponse.json({ success: false, error: "Failed to generate text.", status: 500 });
    }
}