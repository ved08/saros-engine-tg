# SAROS DLMM Telegram Bot

A Telegram bot for managing Dynamic Liquidity Market Maker (DLMM) positions with automated rebalancing, status monitoring, and alerts.

## Features

- 📊 **Position Status**: Monitor all your DLMM positions in real-time
- ⚖️ **Auto Rebalancing**: Automatically rebalance positions when they fall out of range
- 🎯 **Strategy Management**: Configure custom rebalancing strategies
- 💰 **Liquidity Management**: Deposit and withdraw liquidity easily
- 🔔 **Smart Alerts**: Get notified when positions need attention
- 📱 **User-Friendly Interface**: Interactive buttons and clear messaging

## Quick Start

### 1. Prerequisites

- Node.js 18+ installed
- A Telegram bot token from [@BotFather](https://t.me/botfather)

### 2. Installation

```bash
# Clone the repository
git clone <repository-url>
cd saros-dlmm

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env
```

### 3. Configuration

Edit `.env` file with your bot token:

```env
BOT_TOKEN=your_telegram_bot_token_here
NODE_ENV=development
```

### 4. Get Your Bot Token

1. Message [@BotFather](https://t.me/botfather) on Telegram
2. Send `/newbot` command
3. Follow the prompts to create your bot
4. Copy the token and add it to your `.env` file

### 5. Run the Bot

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm run build
npm start
```

## Available Commands

- `/start` - Initialize the bot and see welcome message
- `/help` - Show detailed command information
- `/status` - Check your current DLMM positions
- `/rebalance` - Manually trigger position rebalancing
- `/strategy` - Set up automatic rebalancing strategies
- `/deposit` - Add liquidity to positions
- `/withdraw` - Remove liquidity from positions
- `/alerts` - Configure position alerts

## Bot Commands Overview

### Position Management
- **Status Checking**: Real-time position monitoring
- **Rebalancing**: Manual and automated position rebalancing
- **Liquidity Management**: Easy deposit/withdraw functionality

### Strategy Configuration
- **Conservative**: Rebalance when 20% out of range
- **Aggressive**: Rebalance when 10% out of range  
- **Safe**: Rebalance when 30% out of range
- **Custom**: Set your own parameters

### Alert System
- Position out of range notifications
- Large price movement alerts
- Rebalance completion confirmations
- System maintenance updates

## Development

### Project Structure

```
src/
├── index.ts          # Main bot entry point
├── config.ts         # Environment configuration
├── commands.ts       # Bot command handlers
├── types.ts          # TypeScript type definitions
└── ...               # Additional modules (to be added)
```

### Current Status

This is the initial bot framework with:
- ✅ Basic command structure
- ✅ Interactive inline keyboards
- ✅ Error handling and logging
- ✅ TypeScript support
- 🚧 DLMM integration (coming next)
- 🚧 Real position data (coming next)
- 🚧 Actual rebalancing logic (coming next)

## Next Steps

1. **DLMM Library Integration**: Connect to actual DLMM protocol
2. **Wallet Connection**: Implement wallet connectivity
3. **Position Data**: Fetch real position information
4. **Rebalancing Logic**: Implement actual rebalancing algorithms
5. **Database Integration**: Store user preferences and history
6. **Advanced Features**: Price charts, analytics, etc.

## Contributing

This bot is built with modularity in mind. Each feature is separated into its own module for easy maintenance and extension.

## License

[Your License Here]