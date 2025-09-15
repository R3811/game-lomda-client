import { Component, inject, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { RoutingService } from '../../Services/routing.service';
import { Title } from '@angular/platform-browser';
import { DialogStateStoreService } from '../../Services/Stores/dialog-state-store.service';

@Component({
  selector: 'app-dialog-payment',
  imports: [MatInputModule,MatFormFieldModule],
  templateUrl: './dialog-payment.component.html',
  styleUrl: './dialog-payment.component.scss',
  standalone:true
})
export class DialogPaymentComponent implements OnInit{
  constructor(@Inject(MAT_DIALOG_DATA) public price:number, private routingService:RoutingService,private titleService: Title,private DialogStateServiceS:DialogStateStoreService){}
  readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    this.titleService.setTitle('תשלום')
  }
  CloseDialogAndSave(){
    this.dialog.closeAll();
    this.routingService.goToSetManagerPassword();
  }
}

