import { TestBed } from '@angular/core/testing';

import { SessionLog } from './session-log';

describe('SessionLog', () => {
  let service: SessionLog;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SessionLog);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
