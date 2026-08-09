import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "src/app/services/authservices";
import { BankService } from "src/app/services/bankservice";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {
  amount: number = 0;
  target: string = '';
  balance: number = 0;

  constructor(public auth: AuthService, private bank: BankService, private router: Router) {}

  ngOnInit() {
    this.updateBalance();
  }

  deposit() {
    this.bank.deposit(this.auth.currentUser!, this.amount);
    this.updateBalance();
  }

  withdraw() {
    this.bank.withdraw(this.auth.currentUser!, this.amount);
    this.updateBalance();
  }

  transfer() {
    this.bank.transfer(this.auth.currentUser!, this.target, this.amount);
    this.updateBalance();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  updateBalance() {
    this.balance = this.bank.getBalance(this.auth.currentUser!).balance;
  }
}
