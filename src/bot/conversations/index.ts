import { Composer } from 'grammy'
import { MyContext } from '..'
import { conversationRegistration } from './registration'
import { createConversation } from '@grammyjs/conversations'

const composer = new Composer<MyContext>()

composer.use(createConversation(conversationRegistration, 'registration'))

export { composer as conversationsComposer }
