import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { UserFormDataStoreService } from '../Services/Stores/user-form-data-store.service';
import { DialogStateStoreService } from '../Services/Stores/dialog-state-store.service';

export interface PackageCanComponentDeactivate {
  canDeactivate: () => boolean | Promise<boolean>;
}

export const packageCanDeactivateGuardGuard: CanDeactivateFn<PackageCanComponentDeactivate> = (
  component, 
  currentRoute, 
  currentState, 
  nextState
) => {

  const dialogStateS = inject(DialogStateStoreService);
  const userFormDataS = inject(UserFormDataStoreService);

  if (dialogStateS.getState()) {
    return true; 
  } else {
    userFormDataS.clearUserData(); 
    return true;
  }
};
