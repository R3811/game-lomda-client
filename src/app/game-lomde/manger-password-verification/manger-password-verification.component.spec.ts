import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MangerPasswordVerificationComponent } from './manger-password-verification.component';

describe('MangerPasswordVerificationComponent', () => {
  let component: MangerPasswordVerificationComponent;
  let fixture: ComponentFixture<MangerPasswordVerificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MangerPasswordVerificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MangerPasswordVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
