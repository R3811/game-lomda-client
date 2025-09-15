import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainPostmanGameComponent } from './main-postman-game.component';

describe('MainPostmanGameComponent', () => {
  let component: MainPostmanGameComponent;
  let fixture: ComponentFixture<MainPostmanGameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPostmanGameComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainPostmanGameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
