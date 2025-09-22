import { privyClient } from './config';
import { UserWallet, WalletCreationResult } from './types';
import { APIError, PrivyAPIError } from '@privy-io/node';

export class WalletService {
    /**
     * Creates a new Solana wallet for a user based on their Telegram ID
     * @param telegramUserId - The unique Telegram user ID
     * @returns Promise<WalletCreationResult>
     */
    static async createSolanaWallet(telegramUserId: number): Promise<WalletCreationResult> {
        try {
            console.log(`Creating Solana wallet for Telegram user: ${telegramUserId}`);

            // Create user with a Telegram linked account and pregenerated Solana wallet
            const user = await privyClient.users().create({
                linked_accounts: [
                    {
                        type: 'telegram',
                        telegram_user_id: telegramUserId.toString()
                    }
                ],
                custom_metadata: {
                    telegram_user_id: telegramUserId,
                    created_at: new Date().toISOString(),
                    wallet_type: 'solana'
                },
                wallets: [
                    {
                        chain_type: 'solana'
                    }
                ]
            });

            console.log(`User created successfully with ID: ${user.id}`);

            // Extract the Solana wallet from linked_accounts (not wallets array)
            const solanaWallet = (user as any).linked_accounts?.find((account: any) =>
                account.type === 'wallet' && account.chain_type === 'solana'
            );

            if (!solanaWallet) {
                throw new Error('Failed to create Solana wallet');
            }

            const userWallet: UserWallet = {
                id: solanaWallet.id,
                address: solanaWallet.address,
                chain_type: 'solana',
                created_at: new Date().toISOString(),
                user_id: user.id
            };

            console.log(`Solana wallet created successfully: ${userWallet.address}`);

            return {
                success: true,
                wallet: userWallet
            };

        } catch (error) {
            console.error('Error creating Solana wallet:', error);

            if (error instanceof APIError) {
                // Handle API errors (4xx, 5xx responses)
                console.log(`API Error - Status: ${error.status}, Name: ${error.name}`);
                return {
                    success: false,
                    error: `API Error: ${error.name} - ${error.message}`
                };
            } else if (error instanceof PrivyAPIError) {
                // Handle other Privy SDK errors
                console.log(`Privy API Error: ${error.message}`);
                return {
                    success: false,
                    error: `Privy Error: ${error.message}`
                };
            } else {
                // Handle unknown errors
                return {
                    success: false,
                    error: `Unknown error: ${error instanceof Error ? error.message : 'Failed to create wallet'}`
                };
            }
        }
    }

    /**
     * Gets or creates a Solana wallet for a Telegram user
     * @param telegramUserId - The unique Telegram user ID
     * @returns Promise<WalletCreationResult>
     */
    static async getOrCreateWallet(telegramUserId: number): Promise<WalletCreationResult> {
        try {
            console.log(`Getting or creating wallet for Telegram user: ${telegramUserId}`);

            // Always try to create a new user - if user already exists, 
            // Privy will return an appropriate error which we can handle
            return await this.createSolanaWallet(telegramUserId);

        } catch (error) {
            console.error('Error in getOrCreateWallet:', error);
            return {
                success: false,
                error: `Failed to get or create wallet: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }
}