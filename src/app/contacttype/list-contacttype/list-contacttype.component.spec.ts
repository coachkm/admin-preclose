import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListContacttypeComponent } from './list-contacttype.component';

describe('ListContacttypeComponent', () => {
  let component: ListContacttypeComponent;
  let fixture: ComponentFixture<ListContacttypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListContacttypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListContacttypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
