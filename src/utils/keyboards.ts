import { Markup } from "telegraf";

export const mainKeyboard = [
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

export const generateWalletKeyboard = [
  [Markup.button.callback("💰 Generate Wallet", 'generate_wallet')]
];

export const createInlineKeyboard = (buttons: any[]) => {
  return Markup.inlineKeyboard(buttons);
};

export const postWalletGenerationKeyBoard = [
  [
    Markup.button.callback('💸 Send SOL', 'send_sol'),
    Markup.button.callback('🪙 Send Token', 'send_token'),
  ],
]

export const createReplyOptions = (keyboard: any[], parseMode: string = "Markdown") => {
  return {
    parse_mode: parseMode as any,
    ...Markup.inlineKeyboard(keyboard)
  };
};