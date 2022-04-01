import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdateQuestionsComponent } from './add-update-questions.component';

describe('AddUpdateQuestionsComponent', () => {
  let component: AddUpdateQuestionsComponent;
  let fixture: ComponentFixture<AddUpdateQuestionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddUpdateQuestionsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddUpdateQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
