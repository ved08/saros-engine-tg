import { Telegraf } from 'telegraf';
import { BotContext } from './types';
import { setupBasicCommands } from './commands/basic';
import { setupWalletCommands } from './commands/wallet';
import { setupPositionCommands } from './commands/position';
import { setupCallbacks } from './commands/callbacks';

export function setupCommands(bot: Telegraf<BotContext>) {
    // Setup all command modules
    setupBasicCommands(bot);
    setupWalletCommands(bot);
    setupPositionCommands(bot);

    // Setup all callback handlers
    setupCallbacks(bot);

    // Handle unknown commands (should be set up last)
    bot.on('text', (ctx) => {
        if (ctx.message.text.startsWith('/')) {
            ctx.reply('❓ Unknown command. Use /help to see available commands.');
        }
    });
}