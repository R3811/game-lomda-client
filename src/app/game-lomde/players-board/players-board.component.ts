import { Component, OnInit } from '@angular/core';
import { SetPlayerService } from '../../Services/set-player.service';
import { PlayerToGet, PlayerToGetWithAge } from '../../interfaces/game-lomda/player';
import { OnePlayerComponent } from '../one-player/one-player.component';

@Component({
  selector: 'app-players-board',
  imports: [OnePlayerComponent],
  templateUrl: './players-board.component.html',
  styleUrl: './players-board.component.scss'
})
export class PlayersBoardComponent implements OnInit{
  constructor(private playerService:SetPlayerService){}
  playersByUserId :PlayerToGetWithAge[]=[]
  
 ngOnInit(): void {
   this.playerService.getPlayersByUserId().subscribe(data => {
      this.playersByUserId = data;
   });
 }

 getPlayerIdToDelete(playerId: number) {
    this.playerService.deletePlayer(playerId).subscribe({
      next: () => {
        this.playerService.getPlayersByUserId().subscribe(data => {
        this.playersByUserId = data;
   });
      },
      error: (err) => {
        console.error('Error deleting player:', err);
      }
    });
  }
}
 