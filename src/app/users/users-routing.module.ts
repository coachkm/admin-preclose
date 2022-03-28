import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateUsersComponent } from './add-update-users/add-update-users.component';
import { UsersListingComponent } from './users-listing/users-listing.component';
import { ViewUsersComponent } from './view-users/view-users.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Users'
    },
    children: [
     {
        path: '',
        component: UsersListingComponent
      },
      {
        path: 'users/:page',
        component: UsersListingComponent
      },
      {
        path: 'list',
        component: UsersListingComponent
      },
      {
        path: 'add',
        component: AddUpdateUsersComponent
      },
      {
        path: 'edit/:id/:page',
        component: AddUpdateUsersComponent
      },
      {
        path: 'view/:id',
        component: ViewUsersComponent
      }, {
        path: 'view/:id/:page',
        component: ViewUsersComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
