import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DetalleNota } from '../../features/notes/interfaces/detalleNota';
import { ModificarNota } from '../../features/notes/interfaces/modificar-nota';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private http = inject(HttpClient);
  //private tokenLocalStorage = inject(TokenService);
  urlNotes = "http://localhost:8080/api/v1/notas"; 


  createNote(){

    const body = {}

    this.http.post(this.urlNotes,body)
      .subscribe(response =>{
        console.log(response);
      })
  }

  getNote(id:number){
    this.http.get<DetalleNota>(this.urlNotes+`/${id}`)
    .subscribe(response =>{
      console.log(response);
    })
  }

  putNote(){
    let nota: ModificarNota = {
      "id":11,
      "titulo": "titulo nota 11",
      "cuerpo": "cuerpo nota 11"
    }

    this.http.put<ModificarNota>(this.urlNotes, nota)
      .subscribe(response =>{
        console.log(response);
      });
  }


}
