import { buildApp } from './app'
import { env } from './config/env'

async function main() {
  const app = await buildApp()

  try {
    await app.listen({
      host: env.apiHost,
      port: env.apiPort
    })
  } catch (error) {
    app.log.error(error)
    process.exit(1)
  }
}

void main()
