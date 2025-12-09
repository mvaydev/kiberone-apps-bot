import { config as configEnv } from 'dotenv'
configEnv()

import { start } from './bot'
import { logger } from './logger'

bootstrap()

async function bootstrap() {
	await start()
}
