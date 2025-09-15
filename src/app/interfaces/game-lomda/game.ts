export interface Game {
    gameId: number;
    gameType: string;
    gameName: string;
    parentGameId: number | null;
    iconUrl?: string
    level: number;
    children?: Game[];
    instructions:string, 
}

export interface AccessibleGameForPlayer extends Omit<Game,'iconUrl'|'children'>{
    children?:AccessibleGameForPlayer[];
}

