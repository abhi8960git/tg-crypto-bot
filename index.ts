import { Telegraf, Markup } from "telegraf";
import { Keypair } from "@solana/web3.js";
const bot = new Telegraf("8267279614:AAENJgzDmmNGdhKfTqHm4GdfbzeRZh0GrlM");

const USERS: Record<number, Keypair> = {};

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

bot.action("generate_wallet", (ctx)=>{
    ctx.answerCbQuery("Generating new Wallet, dude...");
    const keypair = Keypair.generate();
    const userId = ctx.from?.id;
    if (userId) {
        USERS[userId] = keypair;
        ctx.reply(`✅ Wallet generated!\n\n📋 Address: \`${keypair.publicKey.toBase58()}\``, {
            parse_mode: "Markdown",
            ...Markup.inlineKeyboard(mainKeyboard)
        });
    }
})



bot.action("view_address", (ctx)=>{
    ctx.answerCbQuery("Hold on , Dude, We are getting Your Address , I mean Wallet Adress Lol...");
    const userId = ctx.from?.id;
    const keypair = USERS[userId];

    if(!keypair){
        ctx.sendMessage(`Moye Moye Bro, You don't have a Wallet with Us , Please click Below to Generate New One`,{
            parse_mode:"Markdown",
            ...Markup.inlineKeyboard(
                [
                    Markup.button.callback("Generate Wallet", 'generate_wallet')
                ]
            )
        })
        return;
    }

    ctx.sendMessage(`Your Wallet Address , Dude , ${keypair?.publicKey.toBase58()}`,{
        parse_mode:"Markdown",
        ...Markup.inlineKeyboard(mainKeyboard)
    })
})

bot.start(async(ctx)=>{
    return ctx.reply(welcomeMessage,{
        parse_mode:"Markdown",
        ...Markup.inlineKeyboard(mainKeyboard)
    })
})



await bot.launch();
