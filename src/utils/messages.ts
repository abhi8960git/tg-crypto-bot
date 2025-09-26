export const MESSAGES = {
  WELCOME: `🎉 Welcome dude! 🎉

Your crypto wallet companion is ready! Choose an option below:`,

  WALLET_GENERATED: (address: string) => `✅ Wallet generated!

📋 Address: \`${address}\``,

  WALLET_ADDRESS: (address: string) => `🎴 Your Wallet Address, Dude:

\`${address}\``,

  NO_WALLET: `Moye Moye Bro, You don't have a Wallet with Us, Please click Below to Generate New One`,

  GENERATING_WALLET: "Generating new Wallet, dude...",

  GETTING_ADDRESS: "Hold on, Dude, We are getting Your Address, I mean Wallet Address Lol...",

  PRIVATE_KEY: (privateKey: string) => `🔑 Your Private Key (Keep it safe!):

\`${privateKey}\`

⚠️ Never share this with anyone!`,

  BALANCE_CHECK: "💳 Checking your balance...",

  TRANSACTION_HISTORY: "📊 Loading transaction history...",

  SEND_SOL: "💸 Send SOL feature coming soon...",

  SEND_TOKEN: "🪙 Send Token feature coming soon..."
};

export const formatWalletMessage = (type: keyof typeof MESSAGES, ...args: string[]) => {
  const message = MESSAGES[type];
  return typeof message === 'function' ? message(...args) : message;
};