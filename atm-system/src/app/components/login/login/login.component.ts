import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "src/app/services/authservices";
import { BankService } from "src/app/services/bankservice";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent {
  username: string = '';
  constructor(private auth: AuthService, private bank: BankService, private router: Router) {}

  login() {
    this.auth.login(this.username);
    this.bank.createAccount(this.username);
    this.router.navigate(['/dashboard']);
  }
}
