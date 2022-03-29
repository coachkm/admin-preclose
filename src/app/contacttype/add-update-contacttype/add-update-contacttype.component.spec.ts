import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdateContacttypeComponent } from './add-update-contacttype.component';

describe('AddUpdateContacttypeComponent', () => {
  let component: AddUpdateContacttypeComponent;
  let fixture: ComponentFixture<AddUpdateContacttypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddUpdateContacttypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddUpdateContacttypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
