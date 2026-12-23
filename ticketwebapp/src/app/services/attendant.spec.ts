import { TestBed } from '@angular/core/testing';
import { Attendant } from './attendant';

describe('Attendant', () => {
  let service: Attendant;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Attendant);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
