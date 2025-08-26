import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  credentials = { email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}
  login() {
    this.authService
      .login(this.credentials.email, this.credentials.password)
      .subscribe(
        (response) => {
          console.log('Login successful', response);
          this.router.navigate(['/projects']);
        },
        (error) => {
          console.error('Login failed', error);
        }
      );
  }
}
