import { CanActivateFn, Router } from '@angular/router';
import { RoutingPermissionsService } from '../Services/routing-permissions.service';
import { inject } from '@angular/core';
import { Location } from '@angular/common';
import { NavigationStoreServiceService } from '../Services/Stores/navigation-store-service.service';


export const adminAcsessGuard: CanActivateFn = (route, state) => {
   
  const rpService = inject(RoutingPermissionsService); 
  const router = inject(Router); 
  const navStore = inject(NavigationStoreServiceService);
  
  if(rpService.isRegistered()){
    return true
  }
  else{
    alert('אינך מורשה להיכנס לדף זה, הנך מוחזר לדף הקודם');
    const previousUrl = navStore.getPreviousUrl();
    console.log('Previous URL:', previousUrl, '| Current URL:', state.url);
    if (!previousUrl || previousUrl === '' || previousUrl === state.url) {
      return router.createUrlTree(['']);
    }

    return router.createUrlTree([`${previousUrl}`]);
  }
};
