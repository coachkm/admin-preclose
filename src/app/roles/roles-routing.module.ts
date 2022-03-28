import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateRoleComponent } from './add-update-role/add-update-role.component';
import { ListRolesComponent } from './list-roles/list-roles.component';
import { ViewroleComponent } from './viewrole/viewrole.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Roles'
    },
    children: [
      {
        path: '',
        component: ListRolesComponent
      }, {
        path: 'roles/:page',
        component: ListRolesComponent
      },
      {
        path: 'list',
        component: ListRolesComponent
      },
      {
        path: 'view/:id/:page',
        component: ViewroleComponent
      },
      {
        path: 'add',
        component: AddUpdateRoleComponent
      },
      {
        path: 'edit/:id/:page',
        component: AddUpdateRoleComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RolesRoutingModule { }
