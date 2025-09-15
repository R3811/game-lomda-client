import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetManagerPasswordComponent } from './set-manager-password.component';

describe('SetManagerPasswordComponent', () => {
  let component: SetManagerPasswordComponent;
  let fixture: ComponentFixture<SetManagerPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetManagerPasswordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetManagerPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
