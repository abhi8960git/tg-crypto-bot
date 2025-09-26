import { Context } from "telegraf";
import { generateWallet, getWalletAddress, getPrivateKey, validateKeypair } from "../utils/wallet.js";
import { userStorage } from "../utils/storage.js";
import { MESSAGES } from "../utils/messages.js";
import { mainKeyboard, generateWalletKeyboard, createReplyOptions, postWalletGenerationKeyBoard } from "../utils/keyboards.js";

export const handleGenerateWallet = (ctx: Context) => {
  ctx.answerCbQuery(MESSAGES.GENERATING_WALLET);

  const keypair = generateWallet();
  const userId = ctx.from?.id;

  if (userId) {
    userStorage.setUserWallet(userId, keypair);
    const address = getWalletAddress(keypair);

    ctx.reply(
      MESSAGES.WALLET_GENERATED(address),
      createReplyOptions(postWalletGenerationKeyBoard)
    );
  }
};

export const handleViewAddress = (ctx: Context) => {
  ctx.answerCbQuery(MESSAGES.GETTING_ADDRESS);

  const userId = ctx.from?.id;
  if (!userId) return;

  const keypair = userStorage.getUserWallet(userId);

  if (!validateKeypair(keypair)) {
    ctx.sendMessage(
      MESSAGES.NO_WALLET,
      createReplyOptions(generateWalletKeyboard)
    );
    return;
  }

  const address = getWalletAddress(keypair);
  ctx.sendMessage(
    MESSAGES.WALLET_ADDRESS(address),
    createReplyOptions(mainKeyboard)
  );
};

export const handleExportPrivateKey = (ctx: Context) => {
  ctx.answerCbQuery("Getting your private key...");

  const userId = ctx.from?.id;
  if (!userId) return;

  const keypair = userStorage.getUserWallet(userId);

  if (!validateKeypair(keypair)) {
    ctx.sendMessage(
      MESSAGES.NO_WALLET,
      createReplyOptions(generateWalletKeyboard)
    );
    return;
  }

  const privateKey = getPrivateKey(keypair);
  ctx.sendMessage(
    MESSAGES.PRIVATE_KEY(privateKey),
    createReplyOptions(postWalletGenerationKeyBoard)
  );
};

export const handleCheckBalance = (ctx: Context) => {
  ctx.answerCbQuery();
  ctx.reply(
    MESSAGES.BALANCE_CHECK,
    createReplyOptions(mainKeyboard)
  );
};

export const handleTransactionHistory = (ctx: Context) => {
  ctx.answerCbQuery();
  ctx.reply(
    MESSAGES.TRANSACTION_HISTORY,
    createReplyOptions(mainKeyboard)
  );
};

export const handleSendSOL = (ctx: Context) => {
  ctx.answerCbQuery();
  ctx.sendMessage("Can you share address to send to")
};

export const handleSendToken = (ctx: Context) => {
  ctx.answerCbQuery();
  ctx.sendMessage("Can you share address to send to")
};