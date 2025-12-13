import { Component, computed, inject, input, resource } from '@angular/core';
import { NoteService } from '../../core/services/note-service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-note-page',
  imports: [ FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './note-page.html',
  styleUrl: './note-page.css'
})
export class NotePage {

  private noteService = inject(NoteService);

  id = input.required<string>();

  nota = rxResource({

    params: () => ({ id: Number(this.id()) }),
    stream: ({ params }) => {
      if (!params.id || params.id <= 0) {
        throw new Error('ID inválido');
      }
      return this.noteService.getNote(params.id);
    }
  });

}
