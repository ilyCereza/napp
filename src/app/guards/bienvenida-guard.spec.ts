import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import {
  BIENVENIDA_STORAGE_KEY,
  bienvenidaGuard,
  requiereBienvenidaGuard,
} from './bienvenida-guard';

describe('Guards de bienvenida', () => {
  const executeBienvenidaGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => bienvenidaGuard(...guardParameters));

  const executeRequiereBienvenidaGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => requiereBienvenidaGuard(...guardParameters));

  const mockRoute = (replay?: string): ActivatedRouteSnapshot =>
    ({
      queryParamMap: convertToParamMap(replay ? { replay } : {}),
    }) as ActivatedRouteSnapshot;

  const mockState = {} as RouterStateSnapshot;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  it('permite ver la bienvenida la primera vez en /home', () => {
    expect(executeBienvenidaGuard(mockRoute(), mockState)).toBe(true);
  });

  it('redirige de /home a /inicio cuando la bienvenida ya fue vista', () => {
    localStorage.setItem(BIENVENIDA_STORAGE_KEY, 'true');
    const router = TestBed.inject(Router);
    const result = executeBienvenidaGuard(mockRoute(), mockState);
    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/inicio');
  });

  it('permite volver a ver la bienvenida si viene con replay=true', () => {
    localStorage.setItem(BIENVENIDA_STORAGE_KEY, 'true');
    expect(executeBienvenidaGuard(mockRoute('true'), mockState)).toBe(true);
  });

  it('redirige automáticamente a /home desde /inicio si es la primera vez', () => {
    const router = TestBed.inject(Router);
    const result = executeRequiereBienvenidaGuard(mockRoute(), mockState);
    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/home');
  });

  it('permite entrar a /inicio cuando la bienvenida ya fue vista', () => {
    localStorage.setItem(BIENVENIDA_STORAGE_KEY, 'true');
    expect(executeRequiereBienvenidaGuard(mockRoute(), mockState)).toBe(true);
  });
});
