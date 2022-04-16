// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';

// import { PlansRoutingModule } from './plans-routing.module';
// import { AddComponent } from './add/add.component';
// import { ViewComponent } from './view/view.component';
// import { ListComponent } from './list/list.component';


// @NgModule({
//   declarations: [AddComponent, ViewComponent, ListComponent],
//   imports: [
//     CommonModule,
//     PlansRoutingModule
//   ]
// })
// export class PlansModule { }
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';;
import { ListComponent } from './list/list.component';
import { ViewComponent } from './view/view.component';
import { AddComponent } from './add/add.component';
import { PlansRoutingModule } from './plans-routing.module';
import { PlansService } from './plans.service';
// import { UiSwitchModule } from 'ngx-toggle-switch';

@NgModule({
  declarations: [AddComponent, ListComponent, ViewComponent],
  imports: [
    CommonModule,
    PlansRoutingModule,
    NgxSpinnerModule,
    NgxDatatableModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [PlansService]
})
export class PlansModule { }

