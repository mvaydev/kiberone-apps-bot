import { BotError, GrammyError, HttpError } from 'grammy'
import { logger } from '../../logger'

export async function errorHandlingMiddleware(err: BotError) {
	const ctx = err.ctx
	logger.error(`Error while handling update ${ctx.update.update_id}:`)
	const e = err.error
	if (e instanceof GrammyError) logger.error('Error in request:' + e.description)
	else if (e instanceof HttpError) logger.error('Could not contact Telegram:', e)
	else logger.error(e)
}
