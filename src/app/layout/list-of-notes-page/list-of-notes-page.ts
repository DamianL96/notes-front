import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { NoteCard } from '../../features/notes/components/note-card/note-card';
import { DetalleNota } from '../../features/notes/interfaces/detalleNota';
import { ColaboracionNotaPreviewResponse } from '../../core/interfaces/colaboracion-nota-preview-response';
import { NoteService } from '../../core/services/note-service';

@Component({
  selector: 'app-list-of-notes-page',
  imports: [NoteCard],
  templateUrl: './list-of-notes-page.html',
  styleUrl: './list-of-notes-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListOfNotesPage implements OnInit{

  private noteService = inject(NoteService);

  notasPreview = signal<ColaboracionNotaPreviewResponse[]>([]);
  isLoading = signal(false);
  err = signal <string | null>(null);  

  //señal que transforma colaboracionNotaPreviewResponse a notaDetalle
  notas = computed(()=>
    this.notasPreview().map(c => ({
      id: c.idNota,
      titulo: c.titulo,
      cuerpo: c.preview,
      fecha_modificacion: c.fechaModificacion
    } as DetalleNota))
  );


  ngOnInit() {
    this.cargarNotas();
  }

  cargarNotas(){
    this.isLoading.set(true);
    this.noteService.getAllNotes().subscribe({

      next: (data: ColaboracionNotaPreviewResponse[])=>{
        //console.log(data);
        //data.forEach(nota => console.log(nota.titulo, nota.preview))/*Acá se obtiene los datos*/
        
        this.notasPreview.set(data);
        
        this.err.set(null);
      },
      error: (error: any) =>{
        this.err.set("Error cargando notas");
        console.error(error);
      },
      complete:()=> {
        this.isLoading.set(false)
      }

    });
  }

}
