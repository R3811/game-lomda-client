import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { RoutingPermissionsService } from '../Services/routing-permissions.service';
import { RoutingService } from '../Services/routing.service';

export const subscriptionPackagesAcsessGuard: CanActivateFn = (route, state) => {
 
  const rpService = inject(RoutingPermissionsService); 
   const routingService = inject(RoutingService)

  if(rpService.registrationFormIsValid()){
    return true
  }
  else{
    alert('עדיין לא מילאת טופס רישום, הנך מועבר לדף הרישום')
    routingService.goToRegistration('RegistrationAndPurchasePackage');
    return false;
}
};
