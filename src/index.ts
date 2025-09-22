import { Telegraf } from 'telegraf';
import { config } from './config';
import { setupCommands } from './commands';
import { BotContext } from './types';

// Create bot instance
const bot = new Telegraf<BotContext>(config.botToken!);

// Set up error handling
bot.catch((err, ctx) => {
    console.error('Bot error:', err);
    ctx.reply('❌ Sorry, something went wrong. Please try again later.');
});

// Set up commands
setupCommands(bot);

// Bot middleware for logging
bot.use((ctx, next) => {
    const start = Date.now();
    console.log(`[${new Date().toISOString()}] ${ctx.updateType} from ${ctx.from?.username || ctx.from?.id}`);
    return next().then(() => {
        const duration = Date.now() - start;
        console.log(`Request processed in ${duration}ms`);
    });
});

// Handle unknown commands
bot.on('text', (ctx) => {
    if (ctx.message.text.startsWith('/')) {
        ctx.reply('❓ Unknown command. Use /help to see available commands.');
    }
});

// Graceful shutdown
process.once('SIGINT', () => {
    console.log('\n🛑 Stopping bot...');
    bot.stop('SIGINT');
});

process.once('SIGTERM', () => {
    console.log('\n🛑 Stopping bot...');
    bot.stop('SIGTERM');
});

// Start the bot
async function startBot() {
    try {
        console.log('🚀 Starting DLMM Telegram Bot...');

        // Get bot info
        const botInfo = await bot.telegram.getMe();
        console.log(`✅ Bot started successfully: @${botInfo.username}`);

        // Start polling for updates
        await bot.launch();

        console.log('🔄 Bot is now listening for messages...');
        console.log('Press Ctrl+C to stop the bot');

    } catch (error) {
        console.error('❌ Failed to start bot:', error);
        process.exit(1);
    }
}

// Start the bot
startBot();