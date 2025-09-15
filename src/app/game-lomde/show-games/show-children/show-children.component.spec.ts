import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowChildrenComponent } from './show-children.component';

describe('ShowChildrenComponent', () => {
  let component: ShowChildrenComponent;
  let fixture: ComponentFixture<ShowChildrenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowChildrenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowChildrenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
