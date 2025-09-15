import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { RegistrationBase, RegistrationFull, RegistrationFullFull } from '../interfaces/game-lomda/registration-data';
import { UserFormDataStoreService } from './Stores/user-form-data-store.service';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {
  
  constructor(private http:HttpClient,private userFormDataS:UserFormDataStoreService) { }
  tempURL=`https://localhost:7174/api/Temp`;
  userURL=`https://localhost:7174/api/User`;
  errors: string[] = [];

loginOfUser(Name: string, Password: string, rememberMe: boolean,Type:string): Observable<{success: boolean, message?: string, token?: string, alert?: string}> {
  return this.http.post<{success: boolean, message?: string, token?: string, alert?: string}>(`${this.userURL}/login`, { Name, Password, Type}).pipe(
    map((response) => {
      if (response && response.token){
        this.saveToStorage(rememberMe,response.token,Type);
        return { success: true, token: response.token, alert: response.alert };
      } else {
        return { success: false, message: 'תשובה לא תקינה מהשרת' };
      }
    }),
    catchError((err) => {
       const message = (err.error && err.error.message) ? err.error.message : 'אירעה שגיאה';
       return of({ success: false, message });
})
  );
}

postTemp(registered:RegistrationBase){
  this.http.post<RegistrationBase>(this.tempURL, registered).subscribe();
}

isValidUserRegistrationDetails(UserRegistrationDetails: RegistrationFull): Observable<boolean> {
  return this.http.post<{ success: boolean, errors?: string[] }>(
    `${this.userURL}/Correct-details`, 
    UserRegistrationDetails
  ).pipe(
    tap(response => {
      if (response.success) {
        this.userFormDataS.setUserData(UserRegistrationDetails);
        console.log(this.userFormDataS.getUserData());
      } else {
        this.handleErrors(response.errors || []);
      }
    }),
    map(response => response.success),
    catchError(err => {
      if (err.status === 400 && err.error?.errors) {
        this.handleErrors(err.error.errors); 
      } else {
        console.error('שגיאה בלתי צפויה', err);
      }
      return of(false);
    })
  );
}

handleErrors(errors: string[]) {
  this.errors = errors;
}

addManagerPassword(managerPassword:string){
       
   const userDataFromService = this.userFormDataS.getUserData();

    if (userDataFromService) {
        const userData: RegistrationFullFull = {
            ...userDataFromService,
            ManagerPassword: managerPassword
        };

        this.postUser(userData);
    } else {
        console.error("No user data found in the service.");
    }    
}

postUser(userData:RegistrationFullFull){
  this.http.post<any>(this.userURL,userData).subscribe();
}

saveToStorage(rememberMe:boolean,token?: string,Type?:string){
 if (token && Type) {
    const key = `Token_${Type}`;
    if (rememberMe) {
      localStorage.setItem(key, token);
      sessionStorage.setItem(key, token);
    } else {
      sessionStorage.setItem(key, token);
    }
  }
}

getLoginDetailsAuto(tokens: string[]) {
 return this.http.post<any>(`${this.userURL}/RememberMe`,tokens)
      .subscribe();
}
}
