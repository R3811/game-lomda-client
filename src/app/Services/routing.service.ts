import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationStoreServiceService } from './Stores/navigation-store-service.service';
import { AccessibleGameForPlayer } from '../interfaces/game-lomda/game';

@Injectable({
  providedIn: 'root'
})
export class RoutingService {
 
  constructor(private router:Router,private navigationStoreService: NavigationStoreServiceService,private route: ActivatedRoute) { }
  
  goToDefaultPage(){
   this.router.navigate(['']);
  }
  goToLogin(){
   this.router.navigate(['/Login']);
  }
  goToRegistration(type:string){
   this.router.navigate(['/Registration',type]);  
  }
  goToFreeGame(){
   this.router.navigate(['Free-game']);  
  }
  goToSubscriptionPackages(){
   this.router.navigate(['/Subscription-packages']);
  }
  goToHomePage(alertMessage?: string){
   if (alertMessage) {
    this.router.navigate(['/Home-Page'], { state: { alert: alertMessage } });
   } else {
    this.router.navigate(['/Home-Page']);
   }
  }
  goToAddPlayer(){
   this.router.navigate(['/Add-Player']);
  }
  goToSetManagerPassword(){
   this.router.navigate(['/Set-Manager-Password']);
  }
  goToplayersBoard() {
    this.router.navigate(['/Players-Board']);
  }
  goToPreviousUrl(){
    const previousUrl = this.navigationStoreService.getPreviousUrl();
    if (previousUrl) {
      this.router.navigateByUrl(previousUrl);
    } else {
      this.router.navigate(['']);
    }
  }

goToInformationForParents(){
  this.router.navigate(['/InformationForParents']);
}

goToShowChildren(gameId: number): void {
  this.router.navigate(['/children', gameId]);
}

goToGame(gameId: number) {
  this.router.navigate(['/postman', gameId]);
}

goToPageWithFragment(page: string, fragment: string) {
  this.router.navigate([''], { fragment });
}
}
