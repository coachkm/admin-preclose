import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContentRoutingModule } from './content-routing.module';
import { ContentListComponent } from './content-list/content-list.component';
import { ViewcontentComponent } from './viewcontent/viewcontent.component';
import { EditcontentComponent } from './editcontent/editcontent.component';
import { FaqRoutingModule } from '../faq/faq-routing.module';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxCkeditorModule } from 'ngx-ckeditor4';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
  declarations: [ContentListComponent, ViewcontentComponent, EditcontentComponent],
  imports: [
    CommonModule,
    ContentRoutingModule,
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
export class ContentModule { }
