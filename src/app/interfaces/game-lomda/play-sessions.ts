export interface PlaySessions {
  Score: number;
  StartTime: Date | null;
  EndTime: Date | null;
  GameId: number|null;
}

export interface PlaySessionsDTO extends Omit<PlaySessions, 'StartTime' | 'EndTime'> {
  Duration: string | null;
  StartTime: string | null;
  EndTime: string| null;
}

export interface GetPlaySessionsDTO extends PlaySessionsDTO{
  playerId:number,
  playerName:string,
  activityDate:string,
  currentGameName:string,
  rootGameName:string,
  duration: string | null;
  startTime: string | null;
  endTime: string| null;
  score: number;
  gameId: number|null;
}
 