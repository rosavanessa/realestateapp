import { TestBed } from '@angular/core/testing';

import { FakerserviceService } from './fakerservice.service';

describe('FakerserviceService', () => {
  let service: FakerserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FakerserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
