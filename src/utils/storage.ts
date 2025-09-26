import { Keypair } from "@solana/web3.js";

export class UserStorage {
  private users: Record<number, Keypair> = {};

  setUserWallet(userId: number, keypair: Keypair): void {
    this.users[userId] = keypair;
  }

  getUserWallet(userId: number): Keypair | undefined {
    return this.users[userId];
  }

  hasUserWallet(userId: number): boolean {
    return userId in this.users;
  }

  deleteUserWallet(userId: number): boolean {
    if (this.hasUserWallet(userId)) {
      delete this.users[userId];
      return true;
    }
    return false;
  }

  getAllUsers(): number[] {
    return Object.keys(this.users).map(Number);
  }

  getUserCount(): number {
    return Object.keys(this.users).length;
  }
}

export const userStorage = new UserStorage();