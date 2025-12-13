import { Component, ViewEncapsulation }from '@angular/core';
import { ReactiveFormsModule} from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import Quill from 'quill';

@Component({
  selector: 'app-quill-text',
  imports: [QuillModule, ReactiveFormsModule],
  templateUrl: './quill-text.html',
  styleUrl: './quill-text.css',
})
export class QuillText{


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


  /**Cada cierto tiempo enviar la informacion */
  /**Al entrar a la nota, se recarga o que tenga la opcion de actualizar */


}

  