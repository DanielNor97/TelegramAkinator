

const { Telegraf } = require('telegraf')

const bot = new Telegraf('8478638396:AAF0L6HdlPxy9Dlb7CmdLEIRwJbXCmtt3os')

bot.start((ctx) => ctx.reply('Hola 👀'))


let gameState = {}

bot.command('jugar', (ctx) => {
  gameState[ctx.from.id] = { step: 0 }
  ctx.reply('¿Es real? (si/no)')
})



// iniciar juego
bot.command('jugar', (ctx) => {
  gameState[ctx.from.id] = { step: 0 }
  ctx.reply('¿Es real? (si/no)')
})

// manejar respuestas
bot.on('text', (ctx) => {
  const userId = ctx.from.id
  const state = gameState[userId]
  const text = ctx.message.text.toLowerCase()

  if (!state) return

  // validar input
  if (text !== 'si' && text !== 'no') {
    return ctx.reply('Responde solo "si" o "no" 😾')
  }

  // STEP 0
  if (state.step === 0) {
    if (text === 'si') {
      state.step = 1
      ctx.reply('¿Es hombre?')
    } else {
      state.step = 4
      ctx.reply('¿Es un personaje ficticio?')
    }
  }

  // STEP 1
  else if (state.step === 1) {
    if (text === 'si') {
      state.step = 2
      ctx.reply('¿Es un actor?')
    } else {
      state.step = 3
      ctx.reply('¿Es una mujer famosa?')
    }
  }

  // STEP 2
  else if (state.step === 2) {
    ctx.reply('Estoy pensando… 🤔')
    setTimeout(() => {
      ctx.reply('¿Es Brad Pitt? 😏')
    }, 1500)

    delete gameState[userId]
  }

  // STEP 3
  else if (state.step === 3) {
    ctx.reply('¿Es Taylor Swift? 🎤')
    delete gameState[userId]
  }

  // STEP 4
  else if (state.step === 4) {
    ctx.reply('¿Es un personaje animado? 🧙‍♂️')
    delete gameState[userId]
  }
})

// iniciar bot
bot.launch()

console.log('Bot corriendo con madre 🤖')