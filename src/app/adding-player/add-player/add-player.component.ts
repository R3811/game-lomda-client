import { Component, ViewChild} from '@angular/core';
import { AdditionalPremission, PlayerDetails, PlayerGameAccess } from '../../interfaces/game-lomda/player';
import { PlayerDetailsComponent } from '../player-details/player-details.component';
import { PlayerGameAccessComponent } from '../player-game-access/player-game-access.component';
import { AdditionalPermissionsComponent } from '../additional-permissions/additional-permissions.component';
import { MatStepperModule } from '@angular/material/stepper';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { SetPlayerService } from '../../Services/set-player.service';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-player',
  imports: [PlayerDetailsComponent, PlayerGameAccessComponent, AdditionalPermissionsComponent,MatTabsModule,MatIconModule],
  templateUrl: './add-player.component.html',
  styleUrl: './add-player.component.scss',
  standalone:true
})
export class AddPlayerComponent{
 
  constructor(private playerService:SetPlayerService){}

  playerDetailsData!:PlayerDetails;
  playerGameAccess!:PlayerGameAccess;
  additionalPermissionsData!:AdditionalPremission ;
  @ViewChild('playerDetails') playerDetailsComponent!: PlayerDetailsComponent;
  @ViewChild('playerGameAccess') playerGameAccessComponent!: PlayerGameAccessComponent;
  @ViewChild('additionalPermissions') additionalPermissionsComponent!: AdditionalPermissionsComponent;

 onPlayerDetailsDataReceived(data:PlayerDetails) {
    this.playerDetailsData = data;
  }

 onPlayerGameAccessReceived(data:PlayerGameAccess){
   this.playerGameAccess = data;
 }

 onAdditionalPermissionsDataReceived(data:AdditionalPremission) {
    this.additionalPermissionsData = data;
 }

triggerChildren() {

  if (this.playerDetailsComponent) {
    this.playerDetailsComponent.onSubmit();
  }
  if (this.playerGameAccessComponent) {
    this.playerGameAccessComponent.setToParent();
  }
  if (this.additionalPermissionsComponent) {
    this.additionalPermissionsComponent.onSubmit();
  }
  
  this.goToSetPlayer();
  this.resetAll();

}

goToSetPlayer(){
    this.playerService.setPlayerData(this.playerDetailsData,this.playerGameAccess,this.additionalPermissionsData);
}

resetAll(){
  this.playerDetailsComponent.reset();
  this.playerGameAccessComponent.reset();
  this.additionalPermissionsComponent.reset();
}
}
