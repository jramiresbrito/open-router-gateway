import { OpenRouter } from '@openrouter/sdk'
import { config, type ModelConfig } from './config.ts'

export type LLMResponse = {
  model: string
  content: string
}

export class OpenRouterService {
  private client: OpenRouter
  private configuration: ModelConfig

  constructor(configOverride?: ModelConfig) {
    this.configuration = configOverride ?? config

    this.client = new OpenRouter({
      apiKey: this.configuration.apiKey,
      httpReferer: this.configuration.httpReferer,
      appTitle: this.configuration.appTitle,
    })
  }

  async generate(prompt: string): Promise<LLMResponse> {
    const response = await this.client.chat.send({
      chatGenerationParams: {
        models: this.configuration.models,
        messages: [
          {
            role: 'system',
            content: this.configuration.systemPrompt,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        stream: false,
        temperature: this.configuration.temperature,
        maxTokens: this.configuration.maxTokens,
        provider: this.configuration.provider,
      },
    })

    const content = String(response.choices.at(0)?.message.content) ?? ''

    return {
      model: response.model,
      content,
    }
  }
}
