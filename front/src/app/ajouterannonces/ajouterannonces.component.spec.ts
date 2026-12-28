import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AjouterAnnoncesComponent } from './ajouterannonces.component';

describe('AjouterAnnoncesComponent', () => {
  let component: AjouterAnnoncesComponent;
  let fixture: ComponentFixture<AjouterAnnoncesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterAnnoncesComponent]
    });
    fixture = TestBed.createComponent(AjouterAnnoncesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
