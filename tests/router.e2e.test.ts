import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from '../src/server.ts'
import { config } from '../src/config.ts'
import { type LLMResponse, OpenRouterService } from '../src/openRouterService.ts'

console.assert(process.env.OPENROUTER_API_KEY, 'OPENROUTER_API_KEY is not set in env variables')

test('routes to cheaptest model', async () => {
  const customConfig = {
    ...config,
    provider: {
      ...config.provider,
      sort: {
        ...config.provider.sort,
        by: 'price' as const,
      },
    },
  }

  const routerService = new OpenRouterService(customConfig)
  const app = createServer(routerService)

  const response = await app.inject({
    method: 'POST',
    url: '/chat',
    body: {
      question: 'Hello, tell me how Open Router calculates the cheapest model price',
    },
  })

  assert.equal(response.statusCode, 200)
  const body = response.json() as LLMResponse

  assert.equal(body.model, 'arcee-ai/trinity-large-preview:free')
})

test('routes to highest throughput model', async () => {
  const customConfig = {
    ...config,
    provider: {
      ...config.provider,
      sort: {
        ...config.provider.sort,
        by: 'throughput' as const,
      },
    },
  }

  const routerService = new OpenRouterService(customConfig)
  const app = createServer(routerService)

  const response = await app.inject({
    method: 'POST',
    url: '/chat',
    body: {
      question: 'Hello, tell me how Open Router calculates the cheapest model price',
    },
  })

  assert.equal(response.statusCode, 200)
  const body = response.json() as LLMResponse

  assert.equal(body.model, 'nvidia/nemotron-3-nano-30b-a3b:free')
})
