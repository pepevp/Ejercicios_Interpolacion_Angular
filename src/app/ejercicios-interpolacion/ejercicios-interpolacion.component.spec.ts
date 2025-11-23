import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EjerciciosInterpolacionComponent } from './ejercicios-interpolacion.component';

describe('EjerciciosInterpolacionComponent', () => {
  let component: EjerciciosInterpolacionComponent;
  let fixture: ComponentFixture<EjerciciosInterpolacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EjerciciosInterpolacionComponent]
    });
    fixture = TestBed.createComponent(EjerciciosInterpolacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
