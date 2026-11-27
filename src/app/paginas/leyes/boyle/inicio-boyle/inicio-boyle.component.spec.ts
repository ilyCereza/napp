import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioBoyleComponent } from './inicio-boyle.component';

describe('InicioBoyleComponent', () => {
  let component: InicioBoyleComponent;
  let fixture: ComponentFixture<InicioBoyleComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InicioBoyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
