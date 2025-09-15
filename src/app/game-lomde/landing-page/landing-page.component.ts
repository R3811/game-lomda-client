import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { LoginComponent } from '../login/login.component';
import { UserDetailsService } from '../../Services/user-details.service';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { RoutingService } from '../../Services/routing.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-landing-page',
  imports: [MatSlideToggleModule,MatButtonModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
  standalone:true
})
export class LandingPageComponent implements OnInit{
  
  constructor(private routingService:RoutingService, private titleService: Title){}
  readonly dialog = inject(MatDialog);
  
  ngOnInit(): void {//to-do - לכל העמודים בהתאמה - לשנות את הכותרת
    this.titleService.setTitle('דף התחברות משחקולומדה');
    sessionStorage.clear();
  }
  OpenRegistrationToPlay(){
    this.routingService.goToRegistration('PlayToBeImpressed');
  }
  OpenRegistration(){
    this.routingService.goToRegistration('RegistrationAndPurchasePackage');
  }

  OpenLogin(): void {
  this.dialog.open(LoginComponent, {
    height: '65%',
    width: '30%',
    autoFocus: true,
    disableClose: true
});
}

}
