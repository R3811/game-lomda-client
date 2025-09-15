import { TestBed } from '@angular/core/testing';

import { PostManService } from '../post-man.service';

describe('PostManService', () => {
  let service: PostManService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PostManService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
