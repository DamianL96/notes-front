import { Component, inject, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { DetalleNota } from '../../interfaces/detalleNota';
import { Router } from '@angular/router';

@Component({
  selector: 'app-note-card',
  imports: [MatCardModule],
  templateUrl: './note-card.html',
  styleUrl: './note-card.css'
})
export class NoteCard {

  nota = input.required<DetalleNota>();
  private router = inject(Router);

  verNotaCompleta(){
    this.router.navigate(['/note',this.nota().id]);
  }
}
