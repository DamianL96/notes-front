import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './features/auth/login/login';
import { ApiService } from './core/services/api-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private api = inject(ApiService);

  ngOnInit() {
    
  }

  protected readonly title = signal('front-notes-app');

  crearNota(){
    this.api.createNote();
  }

}
