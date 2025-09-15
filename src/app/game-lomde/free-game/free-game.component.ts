import { Component, OnDestroy, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RoutingService } from '../../Services/routing.service';

@Component({
  selector: 'app-free-game',
  imports: [],
  templateUrl: './free-game.component.html',
  styleUrl: './free-game.component.scss',
  standalone:true
})
export class FreeGameComponent implements OnInit{

 constructor(private titleService: Title,private routingService:RoutingService){}

  private timer!: any;
  timerLeft: number = 30;
  isLocked: boolean = false;  

  ngOnInit(): void {
    this.startTimer();
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.timerLeft--;
      if (this.timerLeft <= 0) {
        clearInterval(this.timer);
        this.lockScreen(); 
      }
    },1000);
  }

  lockScreen() {
    this.isLocked = true;
  }

 goToSelectPackage() {
  this.routingService.goToRegistration('RegistrationAndPurchasePackage');
}
}

