import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  authService = inject(AuthService);
  signInForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  signIn() {
    if (this.signInForm.valid) {
      this.authService.signIn(this.signInForm.value.email as string);
    }
  }
}
