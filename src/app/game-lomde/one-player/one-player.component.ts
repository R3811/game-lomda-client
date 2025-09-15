import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { PlayerToGet, PlayerToGetWithAge } from '../../interfaces/game-lomda/player';
import { MatDialog } from '@angular/material/dialog';
import { GetTokenService } from '../../Services/get-token.service';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../login/login.component';
import { AtentionComponent } from '../atention/atention.component';
import { WarningText } from '../../interfaces/game-lomda/warning-text';

@Component({
  selector: 'app-one-player',
  imports: [CommonModule],
  templateUrl: './one-player.component.html',
  styleUrl: './one-player.component.scss'
})
export class OnePlayerComponent implements OnInit{

  constructor(private tokenS:GetTokenService){}
  readonly dialog = inject(MatDialog);
  @Input() player!:PlayerToGetWithAge;
  @Output() playerId = new EventEmitter<number>();
  showDetails: boolean = false;
  blurValue: number=0;
  statusLog = '';
  isClickable = false;

  ngOnInit(): void {
    this.updateLogStatusAndAccessibility();
  }

  onMouseEnter() {
    this.showDetails = true;
    this.blurValue = 1
  }
  onMouseLeave() {
    this.showDetails = false;
    this.blurValue =0;
  }

  deletePlayer(playerId:number){
    const token = this.tokenS.isManager();
    if(token)
      this.playerId.emit(playerId);  
    else{
      const warningMassage:WarningText={
        title:'שגיאה!',
        massage1:'פעולה לא מורשה',
        massage2:'לביצוע פעולה זו נדרשת סיסמת מנהל',
        showTwoButton:false,
        button2:'אישור'
      }
       
      this.warningMassage(warningMassage);
    } 
  }

  editPlayer(){
    const token = this.tokenS.isManager();
    if(token)
      this.OpenLogin();
    else{
      const warningMassage:WarningText={
        title:'שגיאה!',
        massage1:'פעולה לא מורשה',
        massage2:'לביצוע פעולה זו נדרשת סיסמת מנהל',
        showTwoButton:false,
        button2:'אישור'
      }
       
      this.warningMassage(warningMassage);
    } 
  }
  
  changeLogStatus(){ 
    if(this.statusLog === 'התחבר')
      this.OpenLogin();
    else{
      const warningMassage:WarningText={
        title:`הי ${this.player.playerName}!`,
        massage1:'האם אתה בטוח שאתה רוצה להתנתק?',
        massage2:'לאחר שתתנתק תצטרך להקיש קדומת וסיסמה להתחברות מחדש',
        showTwoButton:true,
        button1:'ביטול',
        button2:'המשך'
      }
       
      this.warningMassage(warningMassage);
    }  
  }
  
  warningMassage(warningMassage:WarningText){
    this.dialog.open(AtentionComponent,{
      data:warningMassage,
      height: '25%',
      width: '50%',
      autoFocus: true,
      disableClose: true
    });
  }
  
  OpenLogin(): void {
    this.dialog.open(LoginComponent, {
      data:true,
      height: '65%',
      width: '30%',
      autoFocus: true,
      disableClose: true
   });
  } 

updateLogStatusAndAccessibility() {
    const playerId = this.tokenS.getCurrentPlayerId();
    const isManager = this.tokenS.isManager();

    if (isManager) {
        this.statusLog = 'התחבר';
        this.isClickable = true;
    } else {
        if (String(this.player.playerId) === String(playerId)) {
            this.statusLog = 'התנתק';
            this.isClickable = true; 
        } else {
            this.statusLog = 'התחבר';
            this.isClickable = false;
        }
    }
}
 
}
