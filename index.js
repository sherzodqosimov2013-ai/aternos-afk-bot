const mineflayer = require('mineflayer')

function startBot() {
  const bot = mineflayer.createBot({
    host: 'sherkasherka001.aternos.me',
    port: 59784,
    username: 'Render_247_Bot',
    version: '1.21.1'
  })

  bot.on('spawn', () => {
    console.log('Bot Render serveridan Aternos-ga kirdi!')
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 4000)
  })

  bot.on('end', () => {
    console.log('Bot uzildi, 10 sekunddan keyin qayta ulanadi...')
    setTimeout(startBot, 10000)
  })

  bot.on('error', err => console.log('Xatolik:', err.message))
}

startBot()
