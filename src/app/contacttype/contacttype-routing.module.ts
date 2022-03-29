import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateContacttypeComponent } from './add-update-contacttype/add-update-contacttype.component';
import { ListContacttypeComponent } from './list-contacttype/list-contacttype.component';
import { ViewContacttypeComponent } from './view-contacttype/view-contacttype.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'contacttype'
    },
    children: [
     {
        path: 'contacttype/:page',
        component: ListContacttypeComponent
      }, {
        path: '',
        component: ListContacttypeComponent
      },
      {
        path: 'list',
        component: ListContacttypeComponent
      },
      {
        path: 'add',
        component: AddUpdateContacttypeComponent
      },
      {
        path: 'edit/:id',
        component: AddUpdateContacttypeComponent
      },{
        path: 'edit/:id/:page',
        component: AddUpdateContacttypeComponent
      },
      {
        path: 'view/:id',
        component: ViewContacttypeComponent
      }, {
        path: 'view/:id/:page',
        component: ViewContacttypeComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContacttypeRoutingModule { }
