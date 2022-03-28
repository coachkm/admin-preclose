import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoryRoutingModule } from './category-routing.module';
import { AddUpdateCategoryComponent } from './add-update-category/add-update-category.component';
import { CategoryListingComponent } from './category-listing/category-listing.component';
import { ViewCategoryComponent } from './view-category/view-category.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
  declarations: [AddUpdateCategoryComponent, CategoryListingComponent, ViewCategoryComponent],
  imports: [
    CommonModule,
    CategoryRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule
  ]
})
export class CategoryModule { }
