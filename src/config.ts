import dotenv from 'dotenv';
import { PrivyClient } from '@privy-io/node';

// Load environment variables
dotenv.config();

export const config = {
    botToken: process.env.BOT_TOKEN,
    nodeEnv: process.env.NODE_ENV || 'development',
    webhookUrl: process.env.WEBHOOK_URL,
    port: parseInt(process.env.PORT || '3000', 10),
    privy: {
        appId: process.env.PRIVY_APP_ID,
        appSecret: process.env.PRIVY_APP_SECRET,
    },
};

// Validate required environment variables
if (!config.botToken) {
    throw new Error('BOT_TOKEN is required. Please set it in your .env file.');
}

if (!config.privy.appId || !config.privy.appSecret) {
    throw new Error('PRIVY_APP_ID and PRIVY_APP_SECRET are required. Please set them in your .env file.');
}

// Initialize Privy client
export const privyClient = new PrivyClient({
    appId: config.privy.appId,
    appSecret: config.privy.appSecret,
});