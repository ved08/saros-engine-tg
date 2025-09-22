import { Telegraf, Markup } from 'telegraf';
import { BotContext } from '../types';

export function setupBasicCommands(bot: Telegraf<BotContext>) {
    // Start command - Welcome new users
    bot.start((ctx) => {
        const welcomeMessage = `
🤖 Welcome to DLMM Position Manager Bot!

I help you manage your Dynamic Liquidity Market Maker positions with ease.

Available commands:
/wallet - Create or view your Solana wallet
/help - Show all available commands
/status - Check your current positions
/rebalance - Rebalance your positions
/strategy - Manage your rebalancing strategies
/deposit - Add liquidity to positions
/withdraw - Remove liquidity from positions
/alerts - Configure position alerts

Let's get started! Use /wallet to create your wallet, then /help for detailed information.
    `;

        ctx.reply(welcomeMessage, Markup.inlineKeyboard([
            [Markup.button.callback('💳 Create Wallet', 'create_wallet')],
            [Markup.button.callback('📊 Check Status', 'status')],
            [Markup.button.callback('⚖️ Rebalance', 'rebalance')],
            [Markup.button.callback('⚙️ Strategy', 'strategy')],
        ]));
    });

    // Help command - Show detailed command information
    bot.help((ctx) => {
        const helpMessage = `
📖 DLMM Bot Commands Help

🏠 **Basic Commands:**
/start - Initialize the bot and see welcome message
/help - Show this help message
/wallet - Create or view your Solana wallet

📊 **Position Management:**
/status - View all your current DLMM positions
/rebalance - Manually trigger position rebalancing
/deposit - Add liquidity to existing positions
/withdraw - Remove liquidity from positions

⚙️ **Strategy & Configuration:**
/strategy - Set up automatic rebalancing strategies
/alerts - Configure price range alerts
/settings - Adjust bot preferences

💡 **Tips:**
• Start with /wallet to create your Solana wallet
• Use inline buttons for quick actions
• Set up alerts to never miss important price movements
• Configure strategies for automated management

Need specific help? Contact support or check our documentation.
    `;

        ctx.reply(helpMessage, { parse_mode: 'Markdown' });
    });

}