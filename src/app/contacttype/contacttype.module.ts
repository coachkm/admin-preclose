import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContacttypeRoutingModule } from './contacttype-routing.module';
import { AddUpdateContacttypeComponent } from './add-update-contacttype/add-update-contacttype.component';
import { ListContacttypeComponent } from './list-contacttype/list-contacttype.component';
import { ViewContacttypeComponent } from './view-contacttype/view-contacttype.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgxSpinnerModule } from 'ngx-spinner';


@NgModule({
  declarations: [AddUpdateContacttypeComponent, ListContacttypeComponent, ViewContacttypeComponent],
  imports: [
    CommonModule,
    ContacttypeRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule
  ]
})
export class ContacttypeModule { }
