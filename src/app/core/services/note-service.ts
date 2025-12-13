import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { DetalleNota } from '../../features/notes/interfaces/detalleNota';
import { ModificarNota } from '../../features/notes/interfaces/modificar-nota';
import { PageResponse } from '../interfaces/page-response';
import { ColaboracionNotaPreviewResponse } from '../interfaces/colaboracion-nota-preview-response';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  
  private http = inject(HttpClient);
  private urlNotes = "http://localhost:8080/api/v1/notas";
  private urlGetAllNotes = "http://localhost:8080/api/v1/colaboracion/mias";
  private page = "?page=0&size=4&sort=id,asc";
  createNote(){
    const body = {}

    this.http.post(this.urlNotes,body)
      .subscribe(response => {
        console.log(response);
      })
  }

  getNote(id: number): Observable<DetalleNota>{
    return this.http.get<DetalleNota>(`${this.urlNotes}/${id}`);
  }

  putNote(notaModificada: ModificarNota){
    this.http.put<ModificarNota>(this.urlNotes, notaModificada)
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
