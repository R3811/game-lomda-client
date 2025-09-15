import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NavigationStoreServiceService {

  constructor() { }
   private previousUrlSubject = new BehaviorSubject<any>('');
   previousUrl$: Observable<any> = this.previousUrlSubject.asObservable();

  setPreviousUrl(url: any): void{
    this.previousUrlSubject.next(url);
  }

  getPreviousUrl(): any{
    return this.previousUrlSubject.getValue();
  }

}
