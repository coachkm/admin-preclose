import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OwnerRoutingModule } from './owner-routing.module';
import { AddUpdateOwnerComponent } from './add-update-owner/add-update-owner.component';
import { ListOwnerComponent } from './list-owner/list-owner.component';
import { ViewOwnerComponent } from './view-owner/view-owner.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgxSpinnerModule } from 'ngx-spinner';


@NgModule({
  declarations: [AddUpdateOwnerComponent, ListOwnerComponent, ViewOwnerComponent],
  imports: [
    CommonModule,
    OwnerRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule
  ]
})
export class OwnerModule { }
