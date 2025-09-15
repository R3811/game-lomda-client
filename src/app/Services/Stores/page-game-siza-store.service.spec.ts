import { TestBed } from '@angular/core/testing';

import { PageGameSizaStoreService } from './page-game-siza-store.service';

describe('PageGameSizaStoreService', () => {
  let service: PageGameSizaStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PageGameSizaStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
