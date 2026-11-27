import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioGayComponent } from './inicio-gay.component';

describe('InicioGayComponent', () => {
  let component: InicioGayComponent;
  let fixture: ComponentFixture<InicioGayComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioGayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
