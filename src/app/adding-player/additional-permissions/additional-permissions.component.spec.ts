import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionalPermissionsComponent } from './additional-permissions.component';

describe('AdditionalPermissionsComponent', () => {
  let component: AdditionalPermissionsComponent;
  let fixture: ComponentFixture<AdditionalPermissionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdditionalPermissionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionalPermissionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
