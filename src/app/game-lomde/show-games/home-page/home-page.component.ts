import { Component, OnInit } from '@angular/core';
import { RoutingService } from '../../../Services/routing.service';
import { Title } from '@angular/platform-browser';
import { GameItemService } from '../../../Services/game-item.service';
import {Game } from '../../../interfaces/game-lomda/game';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  standalone:true
})
export class HomePageComponent implements OnInit{
  constructor(private titleService: Title,private gameItemS:GameItemService,private routerS:RoutingService){}
  allRoots: Game[] = [];
  alertMessage: string | null = null;
  showOverlay: boolean = false;
  
  ngOnInit(): void {
    this.titleService.setTitle('דף הבית');
    this.loadRootsAndAccessibility();

    const nav = history.state as { alert?: string };
    if (nav && nav.alert) {
      this.alertMessage = nav.alert;
      this.showOverlay = true;
    }
  }
  
  private loadRootsAndAccessibility(): void {

   this.gameItemS.getAccessibleGame().subscribe((accessibleGames) => {
    this.gameItemS.setAccessibleGames(accessibleGames);

    this.gameItemS.getGameItems().subscribe((allGames) => {
      this.allRoots = allGames.filter(game => game.parentGameId === null);
    })
    })
  }

  isGameAccessible(gameId: number): boolean {
    return Array.from(this.gameItemS.accessibleGameIds).some(ag => ag.gameId === gameId);
  }
 
  goNavigate(gameId: number) {
    const accessibleGame = this.gameItemS.getAccessibleGameById(gameId);
    if (!accessibleGame) return;
    this.navigateTo(accessibleGame.gameId);
  }

  navigateTo(gameId: number): void {
  const hasChild = this.gameItemS.hasChildren(gameId);
  if (hasChild) { 
    this.routerS.goToShowChildren(gameId);
  } else {
    this.routerS.goToGame(gameId); 
  }
}

goToSelectPackage(){
  
}
}