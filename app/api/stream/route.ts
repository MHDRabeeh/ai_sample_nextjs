import {streamText} from "ai"
import { openai } from "@ai-sdk/openai";
import { NextResponse } from "next/server";




export async function POST(request: Request) {
    try {
        const {prompt} = await request.json();
        let result = streamText({
            model: openai("gpt-4.1-nano"),
            prompt: prompt,
        })
    return result.toUIMessageStreamResponse()
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, error: "Failed to generate text.", status: 500 }); 
    }
    
}