import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioIdealesComponent } from './inicio-ideales.component';

describe('InicioIdealesComponent', () => {
  let component: InicioIdealesComponent;
  let fixture: ComponentFixture<InicioIdealesComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioIdealesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
