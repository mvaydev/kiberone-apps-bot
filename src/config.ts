import Joi from 'joi'
import { logger } from './logger'

interface IConfig {
	NODE_ENV: 'development' | 'production'
	BOT_TOKEN: string
	ADMIN_ID: string
}

const schema = Joi.object({
	NODE_ENV: Joi.string().valid('development', 'production').default('development'),
	BOT_TOKEN: Joi.string()
		.pattern(/^[0-9]{8,10}:[a-zA-Z0-9_-]{35}(\/test)?$/)
		.required()
		.description('Telegram Bot Token'),
	ADMIN_ID: Joi.string()
		.pattern(/[0-9]{8,10}/)
		.required(),
})

const { error, value } = schema.validate(process.env, {
	convert: true,
	allowUnknown: true,
	stripUnknown: true,
})

if (error) {
	logger.fatal(error, 'Ошибка валидации переменных окружения:')
	process.exit(1)
}

export const config: IConfig = value
