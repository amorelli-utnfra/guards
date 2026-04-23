import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { formSavedGuard } from './form-saved-guard';

describe('formSavedGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) => 
      TestBed.runInInjectionContext(() => formSavedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
