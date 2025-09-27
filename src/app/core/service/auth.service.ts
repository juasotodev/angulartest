import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  public isAuth = new BehaviorSubject<boolean>(false);
  router = inject(Router);

  signIn(email: string) {
    localStorage.setItem('email', email);
    this.isAuth.next(true);
    this.router.navigate(['/dashboard']);
  }

  signOut() {
    localStorage.removeItem('email');
    this.isAuth.next(false);
    this.router.navigate(['/login']);
  }
  
}
