import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Package } from '../interfaces/game-lomda/package';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionPackagesService {

  constructor(private http: HttpClient) { }
  packageUrl=`https://localhost:7174/api/Packages`; 

  GetPackages(): Observable<any>{
    return this.http.get<Package[]>(`${this.packageUrl}`).pipe(
      map((packages) => {

        const mainPackages = packages.filter(p => !p.parentId);
        return mainPackages.map(main => {
           const monthly = packages.find( 
            p => p.parentId === main.packageId && p.validityPeriod === 30);
           const yearly = packages.find(
            p => p.parentId === main.packageId && p.validityPeriod === 365);
          return {
            name: main.packageName,
            description: main.packageDescription,
            monthlyPrice: monthly?.price,
            monthlyId:monthly?.packageId,
            yearlyPrice: yearly?.price,
            yearlyId:yearly?.packageId
          };
        });
      }) 
    );
  }
}