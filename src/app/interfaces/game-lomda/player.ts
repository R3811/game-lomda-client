export interface PlayerDetails {
  PlayerName:string;
  DateOfBirth:Date;
  PlayerPassword:string;
  ProfilePicture?: File;
}

export interface PlayerGameAccess{
  SelectedGames: number[];
}

export interface AdditionalPremission {
  StartTime?:string;
  EndTime?:string;
  Duration?:number;
  IsActivePlayer:boolean;
  IsInOrder:boolean;
}

export interface MainPlayerToSet extends Omit<PlayerDetails, 'DateOfBirth'>,PlayerGameAccess,AdditionalPremission{
  DateOfBirth: string;
}

export interface PlayerToGet {
  playerId: number,
  userId:number,
  playerName:string,
  playerPassword:string,
  dateOfBirth: string,
  profilePicture: string,
  startTime: string,
  endTime: string,
  duration: number
}

export interface PlayerToGetWithAge extends Omit<PlayerToGet, 'DateOfBirth'>{
  age:number
}


