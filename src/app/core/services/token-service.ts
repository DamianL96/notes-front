import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  saveToken(token: string) {
    window.localStorage.setItem('token', token);
  }

  getToken(): string {
    var token: string | null = window.localStorage.getItem('token');

    if (token != null) {
      return token;
    }
    return 'token vacio';
  }
}
