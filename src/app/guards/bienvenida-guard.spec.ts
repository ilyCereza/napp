import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { bienvenidaGuard } from './bienvenida-guard';

describe('bienvenidaGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => bienvenidaGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
