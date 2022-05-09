import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateOwnerComponent } from './add-update-owner/add-update-owner.component';
import { ListOwnerComponent } from './list-owner/list-owner.component';
import { ViewOwnerComponent } from './view-owner/view-owner.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'owner'
    },
    children: [
     {
        path: 'owner/:page',
        component: ListOwnerComponent
      }, {
        path: '',
        component: ListOwnerComponent
      },
      {
        path: 'list',
        component: ListOwnerComponent
      },
      {
        path: 'add',
        component: AddUpdateOwnerComponent
      },
      {
        path: 'edit/:id',
        component: AddUpdateOwnerComponent
      },{
        path: 'edit/:id/:page',
        component: AddUpdateOwnerComponent
      },
      {
        path: 'view/:id',
        component: ViewOwnerComponent
      }, {
        path: 'view/:id/:page',
        component: ViewOwnerComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OwnerRoutingModule { }
