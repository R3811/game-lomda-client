import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreeGameComponent } from './free-game.component';

describe('FreeGameComponent', () => {
  let component: FreeGameComponent;
  let fixture: ComponentFixture<FreeGameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreeGameComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreeGameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
