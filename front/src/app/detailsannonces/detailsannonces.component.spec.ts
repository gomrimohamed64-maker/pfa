import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsannoncesComponent } from './detailsannonces.component';

describe('DetailsannoncesComponent', () => {
  let component: DetailsannoncesComponent;
  let fixture: ComponentFixture<DetailsannoncesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailsannoncesComponent]
    });
    fixture = TestBed.createComponent(DetailsannoncesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
