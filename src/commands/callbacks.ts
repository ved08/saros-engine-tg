import { Telegraf } from 'telegraf';
import { BotContext } from '../types';
import { WalletService } from '../walletService';

export function setupCallbacks(bot: Telegraf<BotContext>) {
    // Status callbacks
    bot.action('status', (ctx) => {
        ctx.answerCbQuery('Fetching status...');
        // Reuse status command logic
        ctx.reply('🔄 Refreshing your position status...');
    });

    bot.action('refresh_status', (ctx) => {
        ctx.answerCbQuery('Refreshing...');
        ctx.editMessageText('📊 **Status Updated**\n\nYour positions have been refreshed.\n\n*Real implementation will show actual position data.*', {
            parse_mode: 'Markdown'
        });
    });

    // Rebalance callbacks
    bot.action('rebalance', (ctx) => {
        ctx.answerCbQuery('Starting rebalance...');
        ctx.reply('⚖️ Initiating position rebalancing...');
    });

    bot.action('confirm_rebalance', (ctx) => {
        ctx.answerCbQuery('Rebalancing confirmed!');
        ctx.editMessageText('✅ **Rebalancing Initiated**\n\nYour positions are being rebalanced. You\'ll receive updates as transactions complete.\n\n🔄 Estimated time: 3-5 minutes', {
            parse_mode: 'Markdown'
        });
    });

    bot.action('cancel_rebalance', (ctx) => {
        ctx.answerCbQuery('Rebalancing cancelled');
        ctx.editMessageText('❌ **Rebalancing Cancelled**\n\nYour positions remain unchanged. Use /rebalance when you\'re ready to proceed.', {
            parse_mode: 'Markdown'
        });
    });

    // Strategy callbacks
    bot.action(/strategy_(.+)/, (ctx) => {
        const strategy = ctx.match[1];
        ctx.answerCbQuery(`${strategy} strategy selected`);
        ctx.editMessageText(`✅ **Strategy Updated**\n\nYou've selected the **${strategy}** rebalancing strategy.\n\n*Configuration will be implemented in the full version.*`, {
            parse_mode: 'Markdown'
        });
    });

    // Wallet callbacks
    bot.action('create_wallet', async (ctx) => {
        ctx.answerCbQuery('Creating wallet...');

        if (!ctx.from?.id) {
            ctx.reply('❌ Unable to identify user. Please try again.');
            return;
        }

        try {
            const result = await WalletService.getOrCreateWallet(ctx.from.id);

            if (result.success && result.wallet) {
                ctx.editMessageText(`✅ **Wallet Created Successfully!**\n\n📍 **Address:** \`${result.wallet.address}\`\n\nUse /wallet to see full details.`, {
                    parse_mode: 'Markdown'
                });
            } else {
                ctx.editMessageText(`❌ **Wallet Creation Failed**\n\n${result.error || 'Unknown error occurred'}\n\nPlease try /wallet command.`, {
                    parse_mode: 'Markdown'
                });
            }
        } catch (error) {
            console.error('Error in create_wallet callback:', error);
            ctx.editMessageText('❌ An unexpected error occurred. Please try /wallet command.', {
                parse_mode: 'Markdown'
            });
        }
    });

    bot.action(/copy_(.+)/, (ctx) => {
        const address = ctx.match[1];
        ctx.answerCbQuery('Address copied to clipboard!');
        ctx.reply(`📋 **Wallet Address Copied**\n\n\`${address}\`\n\nYou can now paste this address to receive Solana tokens.`, {
            parse_mode: 'Markdown'
        });
    });

    bot.action(/balance_(.+)/, (ctx) => {
        const walletId = ctx.match[1];
        ctx.answerCbQuery('Checking balance...');
        ctx.reply(`💰 **Balance Check**\n\n🚧 Balance checking feature is being implemented.\n\nWallet ID: \`${walletId}\`\n\nComing soon!`, {
            parse_mode: 'Markdown'
        });
    });

    bot.action('retry_wallet', async (ctx) => {
        ctx.answerCbQuery('Retrying wallet creation...');

        if (!ctx.from?.id) {
            ctx.reply('❌ Unable to identify user. Please try again.');
            return;
        }

        try {
            const result = await WalletService.getOrCreateWallet(ctx.from.id);

            if (result.success && result.wallet) {
                ctx.editMessageText(`✅ **Wallet Created Successfully!**\n\n📍 **Address:** \`${result.wallet.address}\`\n\nUse /wallet to see full details.`, {
                    parse_mode: 'Markdown'
                });
            } else {
                ctx.editMessageText(`❌ **Wallet Creation Still Failed**\n\n${result.error || 'Unknown error occurred'}\n\nPlease contact support if this continues.`, {
                    parse_mode: 'Markdown'
                });
            }
        } catch (error) {
            console.error('Error in retry_wallet callback:', error);
            ctx.editMessageText('❌ An unexpected error occurred. Please contact support.', {
                parse_mode: 'Markdown'
            });
        }
    });

    bot.action('contact_support', (ctx) => {
        ctx.answerCbQuery('Opening support options...');
        ctx.reply('🆘 **Support Contact**\n\n📧 Email: support@your-domain.com\n💬 Telegram: @your_support_bot\n\n📝 Please include:\n• Your Telegram user ID\n• Description of the issue\n• Any error messages\n\nWe\'ll get back to you within 24 hours!');
    });

    // Generic cancel callback
    bot.action(/cancel_(.+)/, (ctx) => {
        const action = ctx.match[1];
        ctx.answerCbQuery('Operation cancelled');
        ctx.editMessageText(`❌ **${action.charAt(0).toUpperCase() + action.slice(1)} Cancelled**\n\nOperation was cancelled. Use the respective command to try again.`, {
            parse_mode: 'Markdown'
        });
    });

    // Placeholder callbacks for other actions
    const placeholderActions = [
        'rebalance_all', 'select_position', 'quick_deposit', 'quick_withdraw',
        'show_positions', 'alert_out_range', 'alert_price_moves', 'alert_rebalance', 'alert_settings'
    ];

    placeholderActions.forEach(action => {
        bot.action(action, (ctx) => {
            ctx.answerCbQuery('Feature coming soon!');
            ctx.reply(`🚧 **Feature In Development**\n\nThe ${action.replace('_', ' ')} feature is being implemented. Stay tuned for updates!`);
        });
    });
}