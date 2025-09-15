import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AdditionalPremission,MainPlayerToSet, PlayerDetails, PlayerGameAccess, PlayerToGet, PlayerToGetWithAge} from '../interfaces/game-lomda/player';
import { GetTokenService } from './get-token.service';


@Injectable({
  providedIn: 'root'
})
export class SetPlayerService {
  constructor(private http:HttpClient,private tokenS:GetTokenService ) { }
  playerUrl= `https://localhost:7174/api/Player`;

getPlayersByUserId(): Observable<PlayerToGetWithAge[]> {
  const token = this.tokenS.getToken(); 
  const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
  });

  return this.http.get<PlayerToGet[]>(`${this.playerUrl}`, { headers }).pipe(
    map(players => players.map(player => ({
      playerId: player.playerId,
      userId: player.userId,
      playerName: player.playerName,
      playerPassword:player.playerPassword,
      profilePicture: player.profilePicture,
      startTime: player.startTime,
      endTime: player.endTime,
      duration: player.duration,
      age: this.calculateAge(player.dateOfBirth) 
    } as PlayerToGetWithAge)))
  );
}

setPlayerData(playerDetails: PlayerDetails,playerGameAccess:PlayerGameAccess,additionalPermissions:AdditionalPremission){
  const formattedDateOfBirth = this.saveDate(playerDetails.DateOfBirth);
  const player: MainPlayerToSet = {
    ...playerDetails,
    ...playerGameAccess,
    ...additionalPermissions,
    DateOfBirth: formattedDateOfBirth,
  };
  this.postPlayer(player);
}

postPlayer(player:MainPlayerToSet){
  if (this.tokenS.isManager()) {
    const token = this.tokenS.getToken(); 
    const headers = new HttpHeaders({
     'Authorization': `Bearer ${token}`});

   return this.http.post<any>(this.playerUrl, player, { headers }).subscribe();
  } else {
    throw new Error('שגיאה! רק מנהל יכול להוסיף שחקנים');
  }

}

saveDate(DateOfBirth:Date):string{
 const dateOnly: string = DateOfBirth.toISOString().split('T')[0]; 
  return dateOnly;
}

calculateAge(dateOfBirth: string): number {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
}

deletePlayer(playerId: number) {
  if (this.tokenS.isManager()) {
    const token = this.tokenS.getToken(); 
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete(`${this.playerUrl}/${playerId}`, { headers });
  } else {
    throw new Error('שגיאה! רק מנהל יכול למחוק שחקן');
  }
}

}


