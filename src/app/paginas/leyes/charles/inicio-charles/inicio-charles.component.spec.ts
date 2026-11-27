import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioCharlesComponent } from './inicio-charles.component';

describe('InicioCharlesComponent', () => {
  let component: InicioCharlesComponent;
  let fixture: ComponentFixture<InicioCharlesComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioCharlesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
