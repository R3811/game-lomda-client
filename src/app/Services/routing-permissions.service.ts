import { Injectable } from '@angular/core';
import { UserDetailsService } from './user-details.service';
import { UserFormDataStoreService } from './Stores/user-form-data-store.service';
import { TempDetailsStoreService } from './Stores/temp-details-store.service';

@Injectable({
  providedIn: 'root'
})
export class RoutingPermissionsService {

 constructor(private userFormDataS:UserFormDataStoreService,private tempService:TempDetailsStoreService) { }
//  בדיקת מעבר לא רלוונטית - יש טוקן - אמורה לבצע שליפת תפקיד מהטוקן
 userType = sessionStorage.getItem('UserType');
 IdUser = sessionStorage.getItem('IdUser')||localStorage.getItem('IdUser');//לבדוק שייכות של מנהל לחשבון מנוי אם תואם אפשר
  
isRegistered(){
    if (this.userType == 'Manager') 
      return true;   
    else 
      return false;
}

registrationFormIsValid(){
  if(this.userFormDataS.getUserData())
    return true
  else
    return false
}

}
