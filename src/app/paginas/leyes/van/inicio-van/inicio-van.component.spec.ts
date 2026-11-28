import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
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

  it('marca todos los campos faltantes y enfoca el primer campo al cerrar el alert', () => {
    // Incógnita por defecto es V; P, n y T están vacíos
    component.calculate();
    fixture.detectChanges();

    expect(component.errorMessage()).toBeTruthy();
    expect(component.invalidField()).toBe('P');
    expect(component.invalidFields()).toEqual(['P', 'n', 'T']);

    const el = fixture.nativeElement as HTMLElement;
    const pInput = el.querySelector<HTMLInputElement>('#vdw-p')!;
    const nInput = el.querySelector<HTMLInputElement>('#vdw-n')!;
    const tInput = el.querySelector<HTMLInputElement>('#vdw-t')!;
    expect(pInput.classList.contains('input-error')).toBe(true);
    expect(nInput.classList.contains('input-error')).toBe(true);
    expect(tInput.classList.contains('input-error')).toBe(true);

    // Al cerrar el alert debe enfocar el input faltante #vdw-p
    document.body.appendChild(fixture.nativeElement);
    const focusSpy = vi.spyOn(pInput, 'focus');
    component.dismissError();
    fixture.detectChanges();

    expect(component.errorMessage()).toBeNull();
    expect(focusSpy).toHaveBeenCalled();
    fixture.nativeElement.remove();
  });

  it('marca constantes a y b cuando faltan y enfoca #vdw-a', () => {
    component.constantA = null;
    component.constantB = null;
    component.calculate();
    fixture.detectChanges();

    expect(component.invalidField()).toBe('a');
    expect(component.invalidFields()).toContain('a');
    expect(component.invalidFields()).toContain('b');

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#vdw-a')?.classList.contains('input-error')).toBe(true);
    expect(el.querySelector('#vdw-b')?.classList.contains('input-error')).toBe(true);
  });
});
