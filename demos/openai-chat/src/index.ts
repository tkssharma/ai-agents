import OpenAI from 'openai';
import { AI_PROVIDERS, createConfig } from '@ai-demos/shared';

const config = createConfig(AI_PROVIDERS.OPENAI, 'gpt-4o');

async function main() {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  console.log('Using config:', config);

  const response = await client.chat.completions.create({
    model: config.model,
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello! What can you help me with?' },
    ],
  });

  console.log('Response:', response.choices[0]?.message?.content);
}

main().catch(console.error);
