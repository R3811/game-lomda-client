import { Component, inject, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogContent, MatDialogModule } from '@angular/material/dialog';
import { WarningText } from '../../interfaces/game-lomda/warning-text';

@Component({
  selector: 'app-atention',
  imports: [MatDialogActions,MatDialogContent,MatDialogModule,MatButtonModule],
  templateUrl: './atention.component.html',
  styleUrl: './atention.component.scss'
})
export class AtentionComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public warningMassage:WarningText){}
  readonly dialog = inject(MatDialog);

 button1() {
  if(this.warningMassage.showTwoButton)
    this.close();
 } 

 button2() {
   if(this.warningMassage.showTwoButton){
    this.continue();
   }
   else
    this.close();
 }

 close(){
    this.dialog.closeAll();
 } 
  
 continue(){
    sessionStorage.clear();
    this.close();
 }
}
