import { Context } from 'telegraf';

// Extended context for our bot with user session data
export interface BotContext extends Context {
    session?: {
        userId: number;
        walletId?: string;
        walletAddress?: string;
        positions?: any[];
        strategy?: string;
    };
}

// DLMM Position interface (placeholder for now)
export interface DLMMPosition {
    id: string;
    pair: string;
    liquidity: number;
    currentPrice: number;
    lowerBound: number;
    upperBound: number;
    inRange: boolean;
    lastUpdated: Date;
}

// Strategy configuration
export interface Strategy {
    name: string;
    description: string;
    rebalanceThreshold: number;
    priceRange: {
        lower: number;
        upper: number;
    };
}

// Wallet interfaces
export interface UserWallet {
    id: string;
    address: string;
    chain_type: 'solana';
    created_at: string;
    user_id?: string;
}

export interface WalletCreationResult {
    success: boolean;
    wallet?: UserWallet;
    error?: string;
}