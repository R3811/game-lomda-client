import { Component, inject, OnInit } from '@angular/core';
import { SubscriptionPackagesService } from '../../Services/subscription-packages.service';
import { Title } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { DialogPaymentComponent } from '../dialog-payment/dialog-payment.component';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { UserDetailsService } from '../../Services/user-details.service';
import { DialogStateStoreService } from '../../Services/Stores/dialog-state-store.service';
import { UserFormDataStoreService } from '../../Services/Stores/user-form-data-store.service';
import { RegistrationFull } from '../../interfaces/game-lomda/registration-data';

@Component({
  selector: 'app-subscription-packages',
  imports: [CommonModule],
  templateUrl: './subscription-packages.component.html',
  styleUrl: './subscription-packages.component.scss',
  standalone:true
})
export class SubscriptionPackagesComponent implements OnInit{

constructor(private packagesService:SubscriptionPackagesService,private titleService: Title,private router: Router
  ,private DialogStateServiceS:DialogStateStoreService,private userFormDataS:UserFormDataStoreService,){}
packages!:any[];
readonly dialog = inject(MatDialog);

ngOnInit(): void {
 this.titleService.setTitle('חבילות מנויים');
 this.packagesService.GetPackages().subscribe(pkg => {this.packages = pkg});
}

continueToTheNextStage(price:number,packageId:number) {
  
}

savePackageAndopenPayment(price:number,packageId:number){
  const currentData = this.userFormDataS.getUserData();
  if (currentData) {
    const updatedData: RegistrationFull = {
      ...currentData,
      PackageId: packageId
    };
    this.userFormDataS.setUserData(updatedData);
  }
  this.OpenPayment(price);
}

OpenPayment(price:number): void {
  this.DialogStateServiceS.isOpen();
  this.dialog.open(DialogPaymentComponent, {
    data:price,
    height: '70%',
    width: '20%',
    autoFocus: true,
    // disableClose: true
});

}

}
 

  