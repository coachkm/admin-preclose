import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IntakeOuestionRoutingModule } from './intake-ouestion-routing.module';
import { AddUpdateQuestionsComponent } from './add-update-questions/add-update-questions.component';
import { ListQuestionsComponent } from './list-questions/list-questions.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ViewQuestionComponent } from './view-question/view-question.component';


@NgModule({
  declarations: [AddUpdateQuestionsComponent, ListQuestionsComponent, ViewQuestionComponent],
  imports: [
    CommonModule,
    IntakeOuestionRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule
  ]
})
export class IntakeOuestionModule { }
