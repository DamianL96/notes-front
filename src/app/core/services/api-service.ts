import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DetalleNota } from '../../features/notes/interfaces/detalleNota';
import { ModificarNota } from '../../features/notes/interfaces/modificar-nota';
import { map, Observable } from 'rxjs';
import { PageResponse } from '../interfaces/page-response';
import { ColaboracionNotaPreviewResponse } from '../interfaces/colaboracion-nota-preview-response';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private http = inject(HttpClient);
  urlNotes = "http://localhost:8080/api/v1/notas"; 
  urlGetAllNotes = "http://localhost:8080/api/v1/colaboracion/mias";
  page = "?page=0&size=4&sort=id,asc";

  createNote(){

    const body = {}

    this.http.post(this.urlNotes,body)
      .subscribe(response =>{
        console.log(response);
      })
  }

  getNote(id:number): Observable<DetalleNota>{
    return this.http.get<DetalleNota>(this.urlNotes+`/${id}`);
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


  getAllNotes(): Observable<ColaboracionNotaPreviewResponse[]>{
    return this.http.get<PageResponse<ColaboracionNotaPreviewResponse>>(this.urlGetAllNotes+this.page)
      .pipe(
        map(response => response.content)
      );
  }

}
