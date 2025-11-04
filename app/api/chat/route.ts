import { openai } from '@ai-sdk/openai';
import {UIMessage, streamText ,convertToModelMessages} from 'ai';

import { NextResponse } from 'next/server';




export async function POST(req: Request) {
 
  try {
     const messages:{messages: UIMessage[]} = await req.json();
    const  result = streamText({
      model:openai("gpt-4.1-nano"),
      system:"You are a helpful AI assistant.",
      messages:convertToModelMessages(messages.messages)
    })
  
     result.usage.then((usage) => {
      console.log('Input token:', usage.inputTokens);
      console.log('Output token:', usage.outputTokens);
      console.log('Total token:', usage.totalTokens);
      console.log('Cached input token:', usage.cachedInputTokens );
    });
     
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log(error);
    return NextResponse.json(`Internal Server Error :${error}`, { status: 500 });
  }

}