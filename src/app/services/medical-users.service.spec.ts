import { TestBed } from '@angular/core/testing';

import { MedicalUsersService } from './medical-users.service';

describe('MedicalUsersService', () => {
  let service: MedicalUsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedicalUsersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
