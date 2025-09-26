import { Telegraf } from "telegraf";
import { MESSAGES } from "./src/utils/messages.js";
import { mainKeyboard, createReplyOptions } from "./src/utils/keyboards.js";
import {
  handleGenerateWallet,
  handleViewAddress,
  handleExportPrivateKey,
  handleCheckBalance,
  handleTransactionHistory,
  handleSendSOL,
  handleSendToken
} from "./src/handlers/walletHandlers.js";
import { message } from "telegraf/filters";

const bot = new Telegraf(process.env.BOT_TOKEN || "8267279614:AAENJgzDmmNGdhKfTqHm4GdfbzeRZh0GrlM");

bot.start(async (ctx) => {
  return ctx.reply(
    MESSAGES.WELCOME,
    createReplyOptions(mainKeyboard)
  );
});

bot.action("generate_wallet", handleGenerateWallet);
bot.action("view_address", handleViewAddress);
bot.action("export_key", handleExportPrivateKey);
bot.action("check_balance", handleCheckBalance);
bot.action("txn_history", handleTransactionHistory);
bot.action("send_sol", handleSendSOL);
bot.action("send_token", handleSendToken);
bot.on(message("text"), (ctx)=>{
  ctx.sendMessage("hello");
  console.log(ctx.message.text);
})

await bot.launch();

console.log('🚀 Telegram Crypto Bot started!');