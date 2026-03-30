import { type ChatGenerationParams } from '@openrouter/sdk/models'

console.assert(process.env.OPENROUTER_API_KEY, 'OPENROUTER_API_KEY is not set in env variables')

export type ModelConfig = {
  apiKey: string
  httpReferer: string
  appTitle: string
  port: number
  models: string[]
  temperature: number
  maxTokens: number
  systemPrompt: string
  provider: ChatGenerationParams['provider']
}

export const config: ModelConfig = {
  apiKey: process.env.OPENROUTER_API_KEY!,
  httpReferer: process.env.OPENROUTER_SITE_URL!,
  appTitle: 'OpenRouterGateway',
  port: 3000,
  models: [
    // https://openrouter.ai/models?fmt=cards&input_modalities=text&order=pricing-low-to-high&output_modalities=text&max_price=0
    'arcee-ai/trinity-large-preview:free', // wins on price (no idea how that works since they are all free)
    'stepfun/step-3.5-flash:free', // alway loose, lol
    'nvidia/nemotron-3-nano-30b-a3b:free', // wins in latency, throughput
  ],
  temperature: 0.3,
  maxTokens: 500,
  systemPrompt: 'You are an expert assistant that knows everything about LLMs.',
  provider: {
    sort: {
      by: 'throughput', // price, throughput, latency
      partition: 'none',
    },
  },
}
