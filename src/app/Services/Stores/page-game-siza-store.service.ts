import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PageGameSizaStoreService {
  constructor() { }
    private pageGameSizeSubject = new BehaviorSubject<{ width: number, height: number, isFullscreen: boolean }>
    ({ width: 0, height: 0, isFullscreen: false });
    
    pageGameSize$ = this.pageGameSizeSubject.asObservable();

    updatePageGameSize(width: number, height: number, isFullscreen: boolean) {
    this.pageGameSizeSubject.next({ width, height, isFullscreen });
  }

}
