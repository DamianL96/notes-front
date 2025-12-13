import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuillText } from './quill-text';

describe('QuillText', () => {
  let component: QuillText;
  let fixture: ComponentFixture<QuillText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuillText]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuillText);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
