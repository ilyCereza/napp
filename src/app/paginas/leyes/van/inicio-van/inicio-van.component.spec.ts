import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioVanComponent } from './inicio-van.component';

describe('InicioVanComponent', () => {
  let component: InicioVanComponent;
  let fixture: ComponentFixture<InicioVanComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioVanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
