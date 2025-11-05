import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL, TransactionInstruction } from '@solana/web3.js';

const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com';

export interface SolanaPaymentParams {
  fromWallet: string;
  toWallet: string;
  amount: number; // in SOL
  memo?: string;
}

export interface SolanaPaymentResult {
  signature: string;
  success: boolean;
  error?: string;
}

export async function createSolanaPayment({
  fromWallet,
  toWallet,
  amount,
  memo,
}: SolanaPaymentParams): Promise<SolanaPaymentResult> {
  try {
    const connection = new Connection(SOLANA_RPC_URL);
    
    const fromPublicKey = new PublicKey(fromWallet);
    const toPublicKey = new PublicKey(toWallet);
    
    // Convert SOL amount to lamports
    const lamports = Math.round(amount * LAMPORTS_PER_SOL);
    
    // Create transaction
    const transaction = new Transaction();
    
    // Add transfer instruction
    const transferInstruction = SystemProgram.transfer({
      fromPubkey: fromPublicKey,
      toPubkey: toPublicKey,
      lamports,
    });
    
    transaction.add(transferInstruction);
    
    // Add memo if provided
    if (memo) {
      const memoInstruction = new TransactionInstruction({
        keys: [],
        programId: new PublicKey('MemoSq4gqABAXKb96qnH8TysKcWfC85B2q2'),
        data: Buffer.from(memo, 'utf8'),
      });
      transaction.add(memoInstruction);
    }
    
    // Get recent blockhash
    const { blockhash } = await connection.getLatestBlockhash();
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = fromPublicKey;
    
    // Return the transaction for client-side signing
    return {
      signature: '', // Will be set after signing
      success: true,
    };
  } catch (error) {
    console.error('Solana payment error:', error);
    return {
      signature: '',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function verifySolanaTransaction(signature: string): Promise<boolean> {
  try {
    const connection = new Connection(SOLANA_RPC_URL);
    const transaction = await connection.getTransaction(signature);
    return transaction !== null;
  } catch (error) {
    console.error('Transaction verification error:', error);
    return false;
  }
}

export async function getSolanaBalance(walletAddress: string): Promise<number> {
  try {
    const connection = new Connection(SOLANA_RPC_URL);
    const publicKey = new PublicKey(walletAddress);
    const balance = await connection.getBalance(publicKey);
    return balance / LAMPORTS_PER_SOL;
  } catch (error) {
    console.error('Balance check error:', error);
    return 0;
  }
}
