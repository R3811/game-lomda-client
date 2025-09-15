import { CanActivateFn, Router } from '@angular/router';
import { RoutingPermissionsService } from '../Services/routing-permissions.service';
import { inject } from '@angular/core';
import { NavigationStoreServiceService } from '../Services/Stores/navigation-store-service.service';
import { GetTokenService } from '../Services/get-token.service';
import { MatDialog } from '@angular/material/dialog';
import { WarningText } from '../interfaces/game-lomda/warning-text';
import { AtentionComponent } from '../game-lomde/atention/atention.component';

export const informationGuardGuard: CanActivateFn = (route, state) => {
  
  const router = inject(Router); 
  const navStore = inject(NavigationStoreServiceService);
  const currentToken = inject(GetTokenService)
  const dialog = inject(MatDialog);
  
  if(currentToken.isManager()){
    return true
  }
  else{
    prepareWarningDialog(dialog);
    const previousUrl = navStore.getPreviousUrl();
    if (!previousUrl || previousUrl === '' || previousUrl === state.url) {
      return router.createUrlTree(['']);
    }

    return router.createUrlTree([`${previousUrl}`]);
  }
};

function prepareWarningDialog(dialog:MatDialog){
  const warningMassage: WarningText = {
    title: 'שגיאה!',
    massage1: 'פעולה לא מורשה',
    massage2: 'לביצוע פעולה זו נדרשת סיסמת מנהל',
    showTwoButton: false,
    button2: 'אישור'
    };

    openWarningDialog(dialog, warningMassage);
}

function openWarningDialog(dialog: MatDialog, warningMassage: WarningText) {
  dialog.open(AtentionComponent, {
    data: warningMassage,
    height: '25%',
    width: '50%',
    autoFocus: true,
    disableClose: true
  });
}

