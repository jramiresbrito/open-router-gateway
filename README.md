# OpenRouter Gateway

> A lightweight HTTP gateway that intelligently routes LLM requests to the best available free model on [OpenRouter](https://openrouter.ai), based on your preferred optimization strategy — **price**, **throughput**, or **latency**.

---

## What It Does

OpenRouter exposes dozens of free AI models. This gateway wraps that selection behind a single `/chat` endpoint and lets you control **how** the best model is chosen at runtime — cheapest, fastest response, or lowest latency — without changing your application code.

```
Your App  ──POST /chat──►  Gateway  ──►  OpenRouter  ──►  Best Model
                                              │
                              sorts by: price | throughput | latency
```

---

## Stack

| Layer     | Technology                |
|-----------|---------------------------|
| Runtime   | Node.js (ESM, no build step) |
| HTTP      | [Fastify](https://fastify.dev) v5 |
| AI Client | [@openrouter/sdk](https://www.npmjs.com/package/@openrouter/sdk) |
| Testing   | Node.js built-in test runner |

---

## Getting Started

### 1. Prerequisites

- Node.js ≥ 22 (uses `--experimental-strip-types` for native TypeScript)
- An [OpenRouter API key](https://openrouter.ai/keys)

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Create a `.env` file at the project root:

```env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
OPENROUTER_SITE_URL=http://localhost:3000   # optional, used for OpenRouter rankings
```

### 4. Run the server

```bash
npm run dev
```

The server starts at `http://localhost:3000`.

---

## API

### `POST /chat`

Send a question and receive a response from the best available free model.

**Request**

```json
{
  "question": "Explain how transformers work in 3 sentences."
}
```

> `question` must be at least 5 characters.

**Response**

```json
{
  "model": "nvidia/nemotron-3-nano-30b-a3b:free",
  "content": "Transformers are neural networks that use self-attention..."
}
```

| Field     | Description                                      |
|-----------|--------------------------------------------------|
| `model`   | The OpenRouter model ID that handled the request |
| `content` | The generated text response                      |

**Example with curl**

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the capital of France?"}'
```

---

## Configuration

Edit [src/config.ts](src/config.ts) to tune the gateway behavior:

```ts
export const config: ModelConfig = {
  models: [
    'arcee-ai/trinity-large-preview:free',   // wins on price
    'nvidia/nemotron-3-nano-30b-a3b:free',   // wins on throughput/latency
  ],
  temperature: 0.3,
  maxTokens: 500,
  systemPrompt: 'You are an expert assistant that knows everything about LLMs.',
  provider: {
    sort: {
      by: 'throughput',   // 'price' | 'throughput' | 'latency'
      partition: 'none',
    },
  },
}
```

### Sorting strategies

| Strategy     | Best for                          |
|--------------|-----------------------------------|
| `price`      | Lowest cost per token             |
| `throughput` | Highest tokens/sec (default)      |
| `latency`    | Fastest time-to-first-token       |

---

## Testing

The test suite uses real OpenRouter API calls (E2E). Make sure your `.env` is set up before running.

```bash
# Run once
npm test

# Watch mode during development
npm run test:dev
```

Tests verify that each sorting strategy selects the expected model:

- `price` → `arcee-ai/trinity-large-preview:free`
- `throughput` → `nvidia/nemotron-3-nano-30b-a3b:free`

---

## Project Structure

```
open-router-gateway/
├── src/
│   ├── index.ts              # Entry point — wires config, service, and server
│   ├── server.ts             # Fastify server + route definitions
│   ├── openRouterService.ts  # OpenRouter SDK wrapper
│   └── config.ts             # App configuration and model list
├── tests/
│   └── router.e2e.test.ts    # E2E tests for routing strategies
└── package.json
```

---

## License

ISC — see [package.json](package.json).
