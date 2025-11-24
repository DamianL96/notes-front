import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { LoginResponse } from '../interfaces/login-response';
import { TokenService } from '../../../core/services/token-service';

@Component({
  selector: 'login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private http = inject(HttpClient);
  private tokenService = inject(TokenService);

  urlLogin = "http://localhost:8080/api/v1/auth/login";
  urlRegister = "http://localhost:8080/api/v1/auth/register";

  bodyLogin = {
    "email": "emmanuel@gmail.com",
    "password": "EmmanuelLambrecht1234"
  }

  login(){
    const headers = {'Content-Type': 'application/json'};
    this.http.post<LoginResponse>(this.urlLogin, this.bodyLogin, { headers }).subscribe({
      next: (res) => {
        this.tokenService.saveToken(res.tokenJWT);
      },
      error: (err) => {
        console.log('Error object:', err);
      },
      complete: () => {
        console.log('Peticion completada');
      }
    
    })
  }


}
