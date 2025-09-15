import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainMailboxComponent } from './main-mailbox.component';

describe('MainMailboxComponent', () => {
  let component: MainMailboxComponent;
  let fixture: ComponentFixture<MainMailboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainMailboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainMailboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
