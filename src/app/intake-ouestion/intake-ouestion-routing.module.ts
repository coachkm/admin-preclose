import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateQuestionsComponent } from './add-update-questions/add-update-questions.component';
import { ListQuestionsComponent } from './list-questions/list-questions.component';
import { ViewQuestionComponent } from './view-question/view-question.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Intake Question'
    },
    children: [
     {
        path: 'intake-question/:page',
        component: ListQuestionsComponent
      }, {
        path: '',
        component: ListQuestionsComponent
      },
      {
        path: 'list',
        component: ListQuestionsComponent
      },
      {
        path: 'add',
        component: AddUpdateQuestionsComponent
      },
      {
        path: 'edit/:id',
        component: AddUpdateQuestionsComponent
      },{
        path: 'edit/:id/:page',
        component: AddUpdateQuestionsComponent
      },
      {
        path: 'view/:id',
        component: ViewQuestionComponent
      }, {
        path: 'view/:id/:page',
        component: ViewQuestionComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IntakeOuestionRoutingModule { }
