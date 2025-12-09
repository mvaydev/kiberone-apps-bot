import { conversations, type ConversationFlavor } from '@grammyjs/conversations'
import { Bot, Context } from 'grammy'

import { logger } from '../logger'
import { config } from '../config'
import { HydrateFlavor } from '@grammyjs/hydrate'
import { conversationsComposer } from './conversations'
import { errorHandlingMiddleware } from './middleware/errors'

export type MyContext = ConversationFlavor<Context> & HydrateFlavor<Context>
export const bot = new Bot<MyContext>(config.BOT_TOKEN)

bot.use(conversations())
bot.catch(errorHandlingMiddleware)
bot.use(conversationsComposer)

bot.api.setMyCommands([{ command: 'start', description: 'Запустить бота' }])

bot.command('start', async (ctx) => {
	await ctx.conversation.enter('registration')
})

export async function start() {
	logger.info('Bot started: ' + (await bot.api.getMe()).username)
	await bot.start()
	logger.info('Bot stopped')
}
