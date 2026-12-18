import type { IncomingMessage, ServerResponse } from 'node:http'

export function handleGeminiChatRequest(
  req: IncomingMessage,
  res: ServerResponse,
  apiKey: string
): Promise<void>

export default function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void>
