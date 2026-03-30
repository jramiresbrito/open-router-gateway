import { createServer } from './server.ts'
import { config } from './config.ts'
import { OpenRouterService } from './openRouterService.ts'

const routerService = new OpenRouterService(config)
const app = createServer(routerService)

await app.listen({ port: 3000, host: 'localhost' })

// Doing this on tests now
// app
//   .inject({
//     method: 'POST',
//     url: '/chat',
//     body: {
//       question: 'Hello, tell me how Open Router calculates the cheapest model price',
//     },
//   })
//   .then((response) => {
//     console.log('Response status', response.statusCode)
//     console.log('Response body', response.body)
//   })
