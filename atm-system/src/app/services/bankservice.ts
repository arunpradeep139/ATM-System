import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class BankService {
  accounts: { [key: string]: { balance: number, owed: { [key: string]: number } } } = {};

  createAccount(name: string) {
    if (!this.accounts[name]) {
      this.accounts[name] = { balance: 0, owed: {} };
    }
  }

  deposit(name: string, amount: number) {
    let acc = this.accounts[name];
    acc.balance += amount;
    // repay debts if any
    for (let debtor in acc.owed) {
      if (acc.owed[debtor] > 0 && acc.balance > 0) {
        let repayment = Math.min(acc.balance, acc.owed[debtor]);
        acc.balance -= repayment;
        acc.owed[debtor] -= repayment;
        this.accounts[debtor].balance += repayment;
      }
    }
  }

  withdraw(name: string, amount: number) {
    let acc = this.accounts[name];
    if (acc.balance >= amount) {
      acc.balance -= amount;
      return true;
    }
    return false;
  }

  transfer(sender: string, target: string, amount: number) {
    this.createAccount(target);
    let sAcc = this.accounts[sender];
    let tAcc = this.accounts[target];

    if (sAcc.balance >= amount) {
      sAcc.balance -= amount;
      tAcc.balance += amount;
    } else {
      tAcc.balance += sAcc.balance;
      let owed = amount - sAcc.balance;
      tAcc.owed[sender] = (tAcc.owed[sender] || 0) + owed;
      sAcc.balance = 0;
    }
  }

  getBalance(name: string) {
    return this.accounts[name];
  }
}
