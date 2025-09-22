import { Telegraf, Markup } from 'telegraf';
import { BotContext } from '../types';
import { WalletService } from '../walletService';

export function setupWalletCommands(bot: Telegraf<BotContext>) {
    // Wallet command - Create or show wallet
    bot.command('wallet', async (ctx) => {
        if (!ctx.from?.id) {
            ctx.reply('❌ Unable to identify user. Please try again.');
            return;
        }

        const telegramUserId = ctx.from.id;

        try {
            ctx.reply('🔄 Creating/retrieving your Solana wallet...\n\nThis may take a few seconds.');

            const result = await WalletService.getOrCreateWallet(telegramUserId);

            if (result.success && result.wallet) {
                const walletMessage = `
✅ **Your Solana Wallet**

🆔 **Wallet ID:** \`${result.wallet.id}\`
📍 **Address:** \`${result.wallet.address}\`
🔗 **Chain:** Solana
📅 **Created:** ${new Date(result.wallet.created_at).toLocaleDateString()}

💡 **Next Steps:**
• Use this address to receive Solana tokens
• Fund your wallet to start trading DLMM positions
• Use /status to check your positions once funded

⚠️ **Important:** Keep your wallet address safe and never share your private keys!
                `;

                ctx.reply(walletMessage, {
                    parse_mode: 'Markdown',
                    ...Markup.inlineKeyboard([
                        [Markup.button.callback('📋 Copy Address', `copy_${result.wallet.address}`)],
                        [Markup.button.callback('💰 Check Balance', `balance_${result.wallet.id}`)],
                        [Markup.button.callback('📊 View Positions', 'status')],
                    ])
                });
            } else {
                const errorMessage = `
❌ **Wallet Creation Failed**

We encountered an error while creating your wallet:
${result.error || 'Unknown error occurred'}

Please try again in a few moments. If the problem persists, contact support.
                `;

                ctx.reply(errorMessage, {
                    parse_mode: 'Markdown',
                    ...Markup.inlineKeyboard([
                        [Markup.button.callback('🔄 Retry', 'retry_wallet')],
                        [Markup.button.callback('🆘 Support', 'contact_support')],
                    ])
                });
            }
        } catch (error) {
            console.error('Error in wallet command:', error);
            ctx.reply('❌ An unexpected error occurred. Please try again later.');
        }
    });
}