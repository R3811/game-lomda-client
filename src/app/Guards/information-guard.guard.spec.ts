import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { informationGuardGuard } from './information-guard.guard';

describe('informationGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => informationGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
