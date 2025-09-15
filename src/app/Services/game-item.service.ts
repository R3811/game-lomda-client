import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { GetTokenService } from './get-token.service';
import { AccessibleGameForPlayer, Game } from '../interfaces/game-lomda/game';
import { RoutingService } from './routing.service';


@Injectable({
  providedIn: 'root'
})

export class GameItemService {
 constructor(private http:HttpClient,private tokenService:GetTokenService,private routerS:RoutingService) { }
 gameUrl=`https://localhost:7174/api/GameItem`;
 accessibleGameIds: Set<AccessibleGameForPlayer> = new Set();

 
getGameHierarchy(): Observable<Game[]> {
  return this.getGameItems().pipe(
    map(data => this.buildHierarchy(data))
  );
}

getAccessibleGame(): Observable<AccessibleGameForPlayer[]> {
  const token = this.tokenService.getToken(); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });

  return this.http.get<AccessibleGameForPlayer[]>(`${this.gameUrl}/AccessibleGame`, { headers }).pipe(
    map(data => this.buildHierarchy(data))
  );
}

getGameItems(): Observable<Game[]> {
  const token = this.tokenService.getToken();
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });

  return this.http.get<Game[]>(`${this.gameUrl}/GameHierarchy`, { headers });
}

private buildHierarchy<T extends Game>(data: T[], parentId: number | null = null): T[] {
  const map = new Map<number, T>();
  const roots: T[] = [];

  data.forEach(item => {
    map.set(item.gameId, { ...item, children: [] });
  });

  data.forEach(item => {
    if (item.parentGameId === parentId) {
      roots.push(map.get(item.gameId)!);
    } else {
      const parent = map.get(item.parentGameId!);
      if (parent) {
        parent.children?.push(map.get(item.gameId)!);
      }
    }
  });

  return roots;
}

setAccessibleGames(accessibleGames: AccessibleGameForPlayer[]): void {
  this.accessibleGameIds = new Set(accessibleGames);
}

hasChildren(gameId: number): boolean {
  const gamesArray = Array.from(this.accessibleGameIds);
  return this.hasChildrenRecursive(gamesArray, gameId).hasChildren;
}

private hasChildrenRecursive(games: AccessibleGameForPlayer[], gameId: number): { hasChildren: boolean } {
  for (const game of games) {
    if (game.gameId === gameId) {
      return {
        hasChildren: !!(game.children && game.children.length > 0)
      };
    }
    if (game.children && game.children.length > 0) {
      const result = this.hasChildrenRecursive(game.children, gameId);
      if (result.hasChildren) {
        return result;
      }
    }
  }
  return { hasChildren: false };
}

getAccessibleGameById(gameId: number): AccessibleGameForPlayer|undefined{
  return Array.from(this.accessibleGameIds).find(
    ag => ag.gameId === gameId
  );
}

getChildren(gameId: number): AccessibleGameForPlayer[] {
  const gamesArray = Array.from(this.accessibleGameIds);

  function findNode(nodes: AccessibleGameForPlayer[]): AccessibleGameForPlayer | undefined {
    for (const node of nodes) {
      if (node.gameId === gameId) return node;
      if (node.children && node.children.length > 0) {
        const found = findNode(node.children);
        if (found) return found;
      }
    }
    return undefined;
  }

  const node = findNode(gamesArray);
  return node ? node.children || [] : [];
}


}
