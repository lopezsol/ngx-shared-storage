import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxSharedStorage } from './ngx-shared-storage';

describe('NgxSharedStorage', () => {
  let component: NgxSharedStorage;
  let fixture: ComponentFixture<NgxSharedStorage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxSharedStorage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxSharedStorage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
