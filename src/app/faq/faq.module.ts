import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FaqRoutingModule } from './faq-routing.module';
import { AddfaqComponent } from './addfaq/addfaq.component';
import { ViewfaqComponent } from './viewfaq/viewfaq.component';
import { ListfaqComponent } from './listfaq/listfaq.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgxCkeditorModule } from 'ngx-ckeditor4';

@NgModule({
  declarations: [AddfaqComponent, ViewfaqComponent, ListfaqComponent],
  imports: [
    CommonModule,
    FaqRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    
    ReactiveFormsModule,
    NgbModule,
    NgxCkeditorModule.forRoot({
      url: "https://cdn.bootcss.com/ckeditor/4.11.3/ckeditor.js",
      config: {
        filebrowserUploadMethod: "xhr",
        filebrowserUploadUrl: "http://127.0.0.1:8000/index/index/uploads"
      }
    }),
    NgxDatatableModule,
  ]
})
export class FaqModule { }
