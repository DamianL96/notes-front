import { Component, OnDestroy, OnInit, ViewEncapsulation }from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import Quill from 'quill';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { QuillDelta } from './quill-delta';

@Component({
  selector: 'app-quill-text',
  imports: [QuillModule, ReactiveFormsModule],
  templateUrl: './quill-text.html',
  styleUrl: './quill-text.css',
})
export class QuillText implements OnInit, OnDestroy{


  moduleQuill = {
    toolbar:[
    ['bold', 'italic'],        
    [{ 'list': 'bullet' }],
    [{ 'color': [] }, { 'background': [] }],  
    [{ 'align': [] }],
    [{ 'size': ['small', false, 'large', 'huge'] }], 
    [{ 'header': 1 }, { 'header': 2 }], 

    ['clean'],                                        

    ]
  }

  form = new FormGroup({
    content: new FormControl<QuillDelta | null>(null)
  });
  
  private sub?: Subscription;

  ngOnInit(): void {

    this.sub = this.form
      .get('content')!
      .valueChanges
      .pipe(
        debounceTime(800),
        distinctUntilChanged()
      )
      .subscribe(value => {
        console.log( 'Auto- Guardado: ',value);
      })

      
  }

  onEditorReady() {
    const deltaFromBackend = {

      "ops": [
        { "insert": "Hola mundo\n" },
        { "insert": "Texto en negrita", "attributes": { "bold": true } }
      ]

    };

    this.form.get('content')!.setValue
      (deltaFromBackend, {
        emitEvent: false
      });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }


  /**Cada cierto tiempo enviar la informacion */
  /**Al entrar a la nota, se recarga o que tenga la opcion de actualizar */


}

  