import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TokenService } from './token-service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private http = inject(HttpClient);
  //private tokenLocalStorage = inject(TokenService);
  urlNotes = "http://localhost:8080/api/v1/notas"; 


  createNote(){
   // let token = this.tokenLocalStorage.getToken();

    /*const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });*/

    const body = {}

    this.http.post(this.urlNotes,body)
      .subscribe(response =>{
        console.log(response);
      })
  }
}
