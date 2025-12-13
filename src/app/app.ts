import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Login } from './features/auth/login/login';
import { MatCardModule } from '@angular/material/card';
import { NoteCard } from './features/notes/components/note-card/note-card';
import { QuillText } from './core/components/quill-text/quill-text';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Login, NoteCard, RouterLink, QuillText],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  /*private api = inject(ApiService);

  ngOnInit() {
    
  }

  protected readonly title = signal('front-notes-app');

  crearNota(){
    this.api.createNote();
  }

  verNota(){
    this.api.getNote(11);
  }

  modificarNota(){
    this.api.putNote();
  }*/

}
