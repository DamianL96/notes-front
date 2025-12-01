import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfNotesPage } from './list-of-notes-page';

describe('ListOfNotesPage', () => {
  let component: ListOfNotesPage;
  let fixture: ComponentFixture<ListOfNotesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfNotesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfNotesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
