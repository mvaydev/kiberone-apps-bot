import { Context, InlineKeyboard, Keyboard } from 'grammy'
import { Conversation } from '@grammyjs/conversations'
import { config } from '../../config'
import { logger } from '../../logger'

const AGES = {
	junior: { text: '6-8 лет', callback_data: 'age_junior' },
	middle: { text: '9-11 лет', callback_data: 'age_middle' },
	senior: { text: '12-14 лет', callback_data: 'age_senior' },
}

const ADDRESSES = {
	lenina: { text: 'пр. Ленина 24', callback_data: 'address_lenina' },
	naimushina: { text: 'ул. Наймушина 17', callback_data: 'address_naimushina' },
}

export async function conversationRegistration(
	conversation: Conversation,
	ctx: Context
) {
	// Requesting address
	const addressKeyboard = new InlineKeyboard()
		.add(ADDRESSES.lenina)
		.row()
		.add(ADDRESSES.naimushina)
	await ctx.reply(
		'Чтобы записаться на бесплатный мастер-класс, выберите удобный адрес 👇',
		{ reply_markup: addressKeyboard }
	)

	const { callbackQuery: addressQuery } = await conversation.waitForCallbackQuery(
		/address_*/gi
	)

	// Requesting age
	const ageKeyboard = new InlineKeyboard()
		.add(AGES.junior)
		.row()
		.add(AGES.middle)
		.row()
		.add(AGES.senior)
	await ctx.reply('Укажите возраст вашего ребёнка 👇', {
		reply_markup: ageKeyboard,
	})

	const { callbackQuery: ageQuery } = await conversation.waitForCallbackQuery(
		/age_*/gi
	)

	// Requesting phone
	const phoneKeyboard = new Keyboard()
		.requestContact('Отправить мой номер')
		.resized()
		.oneTime()
	await ctx.reply(
		`
Спасибо, остался последний шаг!

Укажите ваш номер телефона, на котором у вас есть Whatsapp.

Наш администратор отправит вам расписание 👇
`,
		{ reply_markup: phoneKeyboard }
	)

	const { message: phoneMessage } = await conversation.waitFor(
		[':contact', '::phone_number'],
		{
			async otherwise(ctx) {
				await ctx.reply('То, что вы указали, не выглядит как номер телефона')
			},
		}
	)

	await ctx.reply(
		`
Спасибо!

Скоро наш администратор свяжется с вами и согласует дату и время мастер-класса!

До встречи на уроке! 🤗
`
	)

	// Sending application to admin
	const app = {
		address: Object.values(ADDRESSES).find(
			(item) => item.callback_data == addressQuery.data
		)!.text,
		age: Object.values(AGES).find((item) => item.callback_data == ageQuery.data)!
			.text,
		phone: phoneMessage?.contact?.phone_number || phoneMessage?.text,
	}
	logger.info(app, 'New application: ')

	await ctx.api.sendMessage(
		config.ADMIN_ID,
		`
<i><b>Новая заявка:</b></i>
<b>Локация:</b> ${app.address}
<b>Возраст:</b> ${app.age}
<b>Телефон:</b> ${app.phone}
<b>Пользователь:</b> ${`<a href="tg://user?id=${ctx.from?.id}">${ctx.from?.first_name}</a>`}
		`,
		{ parse_mode: 'HTML' }
	)
}
