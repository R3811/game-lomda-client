import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTreeModule, MatTreeNestedDataSource } from '@angular/material/tree';
import { Game } from '../../interfaces/game-lomda/game';
import { GameItemService } from '../../Services/game-item.service';
import { Title } from '@angular/platform-browser';
import { NestedTreeControl } from '@angular/cdk/tree';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { PlayerGameAccess } from '../../interfaces/game-lomda/player';

@Component({
  selector: 'app-player-game-access',
  imports: [
    MatButtonModule,
    MatIconModule,
    CommonModule,
    MatTreeModule,
    MatCheckboxModule,
    FormsModule
  ],
  templateUrl: './player-game-access.component.html',
  styleUrls: ['./player-game-access.component.scss']
})
export class PlayerGameAccessComponent implements OnInit {
  constructor(
    private gameItemService: GameItemService,
    private titleService: Title
  ) {}

  @Output() playerGameAccessDataEmitter = new EventEmitter<PlayerGameAccess>();
  treeControl = new NestedTreeControl<Game>(node => node.children);
  dataSource = new MatTreeNestedDataSource<Game>();
  SelectedGames: number[] = [];
  treeRoots: Game[] = [];

ngOnInit() {
    this.titleService.setTitle('הרשאות לשחקן');
    this.gameItemService.getGameHierarchy().subscribe((roots: Game[]) => {
    this.treeRoots = roots;
    this.dataSource.data = this.treeRoots;

    this.SelectedGames = [];
    this.treeRoots.forEach(root => this.selectId(root.gameId));

  });
}

  childrenAccessor = (node: Game) => node.children ?? [];
  hasChild = (_: number, node: Game) => !!node.children && node.children.length > 0;

  isSelected(node: Game): boolean {
    return this.SelectedGames.includes(node.gameId);
  }

  private selectId(id: number) {
    if (!this.SelectedGames.includes(id)) this.SelectedGames.push(id);
  }

  private deselectId(id: number) {
    const i = this.SelectedGames.indexOf(id);
    if (i > -1) this.SelectedGames.splice(i, 1);
  }

 
  getParent(node: Game): Game | undefined {
    for (const root of this.treeRoots) {
      const p = this.findParentInChildren(node, root);
      if (p) return p;
    }
    return undefined;
  }

  private findParentInChildren(node: Game, current: Game): Game | undefined {
    if (current.children && current.children.length > 0) {
      for (const child of current.children) {
        if (child.gameId === node.gameId) return current;
        const found = this.findParentInChildren(node, child);
        if (found) return found;
      }
    }
    return undefined;
  }

  private getAncestors(node: Game): Game[] {
    const res: Game[] = [];
    let cur = this.getParent(node);
    while (cur) {
      res.push(cur);
      cur = this.getParent(cur);
    }
    return res;
  }

  private getDescendants(node: Game): Game[] {
    const res: Game[] = [];
    const dfs = (n: Game) => {
      (n.children ?? []).forEach(c => {
        res.push(c);
        dfs(c);
      });
    };
    dfs(node);
    return res;
  }

  private deselectDescendants(node: Game) {
    this.getDescendants(node).forEach(d => this.deselectId(d.gameId));
  }

  private areAllImmediateChildrenSelected(node: Game): boolean {
    const kids = node.children ?? [];
    return kids.length > 0 && kids.every(k => this.isSelected(k));
  }

 
  private collapseUpFrom(node: Game) {
    let parent = this.getParent(node);
    while (parent) {
      if (this.areAllImmediateChildrenSelected(parent)) {
        (parent.children ?? []).forEach(c => this.deselectId(c.gameId));
        this.selectId(parent.gameId);
        parent = this.getParent(parent);
      } else {
        break;
      }
    }
  }

  private getClosestSelectedAncestor(node: Game): Game | undefined {
    let p = this.getParent(node);
    while (p) {
      if (this.isSelected(p)) return p;
      p = this.getParent(p);
    }
    return undefined;
  }

  toggleSelection(node: Game) {
    if (this.isSelected(node)) {
      this.deselectId(node.gameId);
      return;
    }

    const closestSelectedAncestor = this.getClosestSelectedAncestor(node);
    if (closestSelectedAncestor) {
      this.deselectId(closestSelectedAncestor.gameId);
      this.deselectDescendants(closestSelectedAncestor);

      this.selectId(node.gameId);
      return;
    }

    this.selectId(node.gameId);

    if (this.hasChild(0, node)) {
      this.deselectDescendants(node);
    }

    this.collapseUpFrom(node);
  }

  setToParent() {
    const data: PlayerGameAccess = {
      SelectedGames: this.SelectedGames
    };
    this.playerGameAccessDataEmitter.emit(data);
  }

  reset() {
    this.SelectedGames = [];
    this.gameItemService.getGameHierarchy().subscribe((roots: Game[]) => {
      this.treeRoots = roots;
      this.dataSource.data = this.treeRoots;

      this.SelectedGames = [];
      this.treeRoots.forEach(root => this.selectId(root.gameId));
    });
  }
}
