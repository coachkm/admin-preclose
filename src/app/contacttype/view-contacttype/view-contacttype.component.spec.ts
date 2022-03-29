import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewContacttypeComponent } from './view-contacttype.component';

describe('ViewContacttypeComponent', () => {
  let component: ViewContacttypeComponent;
  let fixture: ComponentFixture<ViewContacttypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewContacttypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewContacttypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
