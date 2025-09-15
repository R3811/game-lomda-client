import { Injectable } from '@angular/core';
import { GetPlaySessionsDTO, PlaySessions, PlaySessionsDTO } from '../interfaces/game-lomda/play-sessions';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GetTokenService } from './get-token.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlaySessionService {
  constructor(private http:HttpClient,private tokenS:GetTokenService) { }
  playSessionUrl=`https://localhost:7174/api/PlaySessions`;

setPlaySessionsDTO(playSession: PlaySessions) {
  const startTimeString =playSession.StartTime ? this.formatTime(playSession.StartTime) : null;
  const endTimeString = playSession.EndTime ? this.formatTime(playSession.EndTime) : null;
  let durationString 
  if (playSession.StartTime && playSession.EndTime) {
        const durationInMilliseconds = playSession.EndTime.getTime() - playSession.StartTime.getTime();    
        durationString = durationInMilliseconds ? this.formatDuration(durationInMilliseconds) : null;
  } else {
      durationString = null;
  }
  
  const playSessionDTO : PlaySessionsDTO ={
    Score:playSession.Score,
    StartTime:startTimeString,
    EndTime:endTimeString,
    Duration:durationString,
    GameId:playSession.GameId
  }
  console.log(playSessionDTO)
  this.postPlaySession(playSessionDTO);
}
    
formatTime(time: Date): string {
  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

formatDuration(durationInMilliseconds: number): string {
  const seconds = Math.floor((durationInMilliseconds / 1000) % 60).toString().padStart(2, '0');
  const minutes = Math.floor((durationInMilliseconds / (1000 * 60)) % 60).toString().padStart(2, '0');
  const hours = Math.floor((durationInMilliseconds / (1000 * 60 * 60)) % 24).toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

postPlaySession(playSessionDTO:PlaySessionsDTO){
  const token = this.tokenS.getToken();
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`});
  return this.http.post<any>(`${this.playSessionUrl}`,playSessionDTO, { headers }).subscribe();
}
 
getAllPlaySessionByUserId(): Observable<GetPlaySessionsDTO[]>{
  if(!this.tokenS.isManager())
    return of([]);;

  const token = this.tokenS.getToken();
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`});
   
  return this.http.get<GetPlaySessionsDTO[]>(`${this.playSessionUrl}/PlaySessionByUserId`, { headers });
}



}

