import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DialogStateStoreService {

  constructor() { }
   private dialogStateSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
   dialogState$: Observable<boolean> = this.dialogStateSubject.asObservable();
   
  public isOpen(){
    this.dialogStateSubject.next(true);
  }

  public getState(): boolean {
    return this.dialogStateSubject.getValue();
  }

  public isClosed(){
    this.dialogStateSubject.next(false);
  }

}
