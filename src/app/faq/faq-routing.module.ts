import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddfaqComponent } from './addfaq/addfaq.component';
import { ListfaqComponent } from './listfaq/listfaq.component';
import { ViewfaqComponent } from './viewfaq/viewfaq.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'FAQ'
    },
    children: [
      {
        path: '',
        component: ListfaqComponent
      }, {
        path: 'faq/:page',
        component: ListfaqComponent
      },
      {
        path: 'list',
        component: ListfaqComponent
      },
      {
        path: 'view/:id/:page',
        component: ViewfaqComponent
      },
      {
        path: 'add',
        component: AddfaqComponent
      },
      {
        path: 'edit/:id/:page',
        component: AddfaqComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FaqRoutingModule { }
