import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { RegistrationFull } from '../../interfaces/game-lomda/registration-data';

@Injectable({
  providedIn: 'root'
})
export class UserFormDataStoreService {

  constructor() { }
  private UserRegistrationDataSubject = new BehaviorSubject<RegistrationFull|null>(null);
  UserRegistrationData$: Observable<any> = this.UserRegistrationDataSubject.asObservable();

setUserData(data: RegistrationFull) {
  this.UserRegistrationDataSubject.next(data);
}

getUserData(): RegistrationFull | null {
  return this.UserRegistrationDataSubject.getValue();
}

clearUserData() {
  this.UserRegistrationDataSubject.next(null);
}
}
