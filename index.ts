import { Telegraf, Markup } from "telegraf";

const bot = new Telegraf("8267279614:AAENJgzDmmNGdhKfTqHm4GdfbzeRZh0GrlM");

const welcomeMessage = `🎉 Welcome dude! 🎉

Your crypto wallet companion is ready! Choose an option below:`;

const mainKeyboard = [
  [
    Markup.button.callback('💰 Generate Wallet', 'generate_wallet'),
  ],
  [
    Markup.button.callback('📋 View Address', 'view_address'),
    Markup.button.callback('🔑 Export Private Key', 'export_key'),
  ],
  [
    Markup.button.callback('💳 Check Balance', 'check_balance'),
    Markup.button.callback('📊 Transaction History', 'txn_history'),
  ],
  [
    Markup.button.callback('💸 Send SOL', 'send_sol'),
    Markup.button.callback('🪙 Send Token', 'send_token'),
  ],
];

bot.start(async(ctx)=>{
    return ctx.reply(welcomeMessage,{
        parse_mode:"Markdown",
        ...Markup.inlineKeyboard(mainKeyboard)
    })
})

await bot.launch();
