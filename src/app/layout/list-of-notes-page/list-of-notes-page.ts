import { Component } from '@angular/core';
import { NoteCard } from '../../features/notes/components/note-card/note-card';

@Component({
  selector: 'app-list-of-notes-page',
  imports: [NoteCard],
  templateUrl: './list-of-notes-page.html',
  styleUrl: './list-of-notes-page.css'
})
export class ListOfNotesPage {

}
