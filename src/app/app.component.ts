import { Component, OnInit } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NavigationStoreServiceService } from './Services/Stores/navigation-store-service.service';
import { filter } from 'rxjs';
import { ContactRequestComponent } from './game-lomde/contact-request/contact-request.component';
import { RoutingService } from './Services/routing.service';
import { CdkAutofill } from "@angular/cdk/text-field";
import { GetTokenService } from './Services/get-token.service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, ContactRequestComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  constructor(
    private router: Router,
    private routerService:RoutingService,
    private navStore: NavigationStoreServiceService,
    private tokenS:GetTokenService
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationStart))
      .subscribe((event: NavigationStart) => {
        const currentUrl = this.router.url;
        this.navStore.setPreviousUrl(currentUrl);
      });
  }
  currentPlayer:string ='';

  checkLoginStatus():boolean{
    return this.tokenS.isToken();
  }

  navigate(route:string) {
    switch (route) {
    case 'free-game':
        this.routerService.goToRegistration('PlayToBeImpressed');
        break;
    case 'packages':
        this.routerService.goToSubscriptionPackages();
        break;
    case 'about':
        this.routerService.goToPageWithFragment('target-page', 'about-section');
        break;
    case 'recommendations':
        // פעולה במקרה של condition3
        break;
    case 'PurchaseSubscription':
        this.routerService.goToRegistration('RegistrationAndPurchasePackage');
        break;
    case 'add-player':
        this.routerService.goToAddPlayer();
        break;
    case 'players-board':
        this.routerService.goToplayersBoard();
        break;
    case 'InformationForParents':
        this.routerService.goToInformationForParents();
        break;
    }
  }

  logoNavigateHome() {
    if (this.checkLoginStatus()) 
      this.routerService.goToHomePage();
    else 
      this.routerService.goToDefaultPage();
 }

  showContactRequest(): boolean {
    const url = this.router.url;
    return url === '/' || url === '/Home-Page';
  }
   
showToolBar(): boolean {
  const url = this.router.url;
  return url.startsWith('/postman/');
}

  getCurrentPlayerName(){
   this.currentPlayer =  this.tokenS.getCurrentPlayerName();
  }
}

