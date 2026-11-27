import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioCombinadaComponent } from './inicio-combinada.component';

describe('InicioCombinadaComponent', () => {
  let component: InicioCombinadaComponent;
  let fixture: ComponentFixture<InicioCombinadaComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioCombinadaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
