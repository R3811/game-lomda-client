import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerGameAccessComponent } from './player-game-access.component';

describe('PlayerGameAccessComponent', () => {
  let component: PlayerGameAccessComponent;
  let fixture: ComponentFixture<PlayerGameAccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerGameAccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerGameAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
