import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCommentaireComponent } from './list-commentaire.component';

describe('ListCommentaireComponent', () => {
  let component: ListCommentaireComponent;
  let fixture: ComponentFixture<ListCommentaireComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListCommentaireComponent]
    });
    fixture = TestBed.createComponent(ListCommentaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
