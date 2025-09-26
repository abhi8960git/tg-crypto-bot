import { Keypair } from "@solana/web3.js";

export const generateWallet = (): Keypair => {
  return Keypair.generate();
};

export const getWalletAddress = (keypair: Keypair): string => {
  return keypair.publicKey.toBase58();
};

export const getPrivateKey = (keypair: Keypair): string => {
  return Buffer.from(keypair.secretKey).toString('hex');
};

export const validateKeypair = (keypair: Keypair | undefined): keypair is Keypair => {
  return keypair !== undefined;
};