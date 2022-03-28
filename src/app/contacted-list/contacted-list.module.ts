import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContactedListRoutingModule } from './contacted-list-routing.module';
import { ContactListComponent } from './contact-list/contact-list.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
  declarations: [ContactListComponent],
  imports: [
    CommonModule,
    ContactedListRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgxDatatableModule,
  ]
})
export class ContactedListModule { }
