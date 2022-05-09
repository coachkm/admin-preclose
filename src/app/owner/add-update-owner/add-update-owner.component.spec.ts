import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdateOwnerComponent } from './add-update-owner.component';

describe('AddUpdateOwnerComponent', () => {
  let component: AddUpdateOwnerComponent;
  let fixture: ComponentFixture<AddUpdateOwnerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddUpdateOwnerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddUpdateOwnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
