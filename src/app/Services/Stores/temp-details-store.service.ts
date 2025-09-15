import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { RegistrationBase } from '../../interfaces/game-lomda/registration-data';

@Injectable({
  providedIn: 'root'
})
export class TempDetailsStoreService {

  constructor() { }
  
  private UserRegistrationDataSubject = new BehaviorSubject<RegistrationBase|null>(null);
    UserRegistrationData$: Observable<any> = this.UserRegistrationDataSubject.asObservable();
  
  setTempData(data: RegistrationBase) {
    this.UserRegistrationDataSubject.next(data);
  }
  
  getTempData(): RegistrationBase | null {
    return this.UserRegistrationDataSubject.getValue();
  }
  
  clearTempData() {
    this.UserRegistrationDataSubject.next(null);
  }
}
