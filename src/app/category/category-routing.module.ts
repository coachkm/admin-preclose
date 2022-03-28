import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddUpdateCategoryComponent } from './add-update-category/add-update-category.component';
import { CategoryListingComponent } from './category-listing/category-listing.component';
import { ViewCategoryComponent } from './view-category/view-category.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Category'
    },
    children: [
     {
        path: 'category/:page',
        component: CategoryListingComponent
      }, {
        path: '',
        component: CategoryListingComponent
      },
      {
        path: 'list',
        component: CategoryListingComponent
      },
      {
        path: 'add',
        component: AddUpdateCategoryComponent
      },
      {
        path: 'edit/:id',
        component: AddUpdateCategoryComponent
      },{
        path: 'edit/:id/:page',
        component: AddUpdateCategoryComponent
      },
      {
        path: 'view/:id',
        component: ViewCategoryComponent
      }, {
        path: 'view/:id/:page',
        component: ViewCategoryComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryRoutingModule { }
