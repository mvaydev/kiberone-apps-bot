import pino from 'pino'
import { multistream } from 'pino'
import { config } from './config'

const fileTransport = pino.transport({
	target: 'pino-roll',
	options: {
		file: './logs/app.log',
		frequency: 'daily',
		mkdir: true,
		maxSize: '10m',
		maxFiles: 7,
		ignore: 'pid,hostname',
	},
})

const prettyTransport = pino.transport({
	target: 'pino-pretty',
	options: {
		colorize: true,
		ignore: 'pid,hostname',
	},
})

export const logger = pino(
	{
		formatters: {
			level: (label) => {
				return { level: label.toUpperCase() }
			},
		},
		timestamp: pino.stdTimeFunctions.isoTime,
		base: null,
	},
	multistream([fileTransport, config.NODE_ENV == 'development' && prettyTransport])
)
