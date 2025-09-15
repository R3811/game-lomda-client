import { Component, OnInit } from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { AccessibleGameForPlayer } from '../../../interfaces/game-lomda/game';
import { GameItemService } from '../../../Services/game-item.service';
import { RoutingService } from '../../../Services/routing.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-show-children',
  imports: [CommonModule],
  templateUrl: './show-children.component.html',
  styleUrl: './show-children.component.scss'
})
export class ShowChildrenComponent implements OnInit{
isPlayed: any;
 constructor(private route: ActivatedRoute,private gameItemS:GameItemService,private routerS:RoutingService ) { }
 gameId!: number;
 children!: AccessibleGameForPlayer[];

ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.gameId = +params.get('gameId')!;
    this.children = this.gameItemS.getChildren(this.gameId);
  });
  console.log(this.children);
}
navigateTo(gameId: number): void {
  const hasChild = this.gameItemS.hasChildren(gameId);
  if (hasChild) { 
    this.routerS.goToShowChildren(gameId);
  } else {
    this.routerS.goToGame(gameId); 
  }
}

}
