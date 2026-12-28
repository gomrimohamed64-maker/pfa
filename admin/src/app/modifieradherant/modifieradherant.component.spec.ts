import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifieradherantComponent } from './modifieradherant.component';

describe('ModifieradherantComponent', () => {
  let component: ModifieradherantComponent;
  let fixture: ComponentFixture<ModifieradherantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifieradherantComponent]
    });
    fixture = TestBed.createComponent(ModifieradherantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
