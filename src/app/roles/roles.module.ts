import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RolesRoutingModule } from './roles-routing.module';
import { ListRolesComponent } from './list-roles/list-roles.component';
import { ViewroleComponent } from './viewrole/viewrole.component';
import { AddUpdateRoleComponent } from './add-update-role/add-update-role.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
  declarations: [ListRolesComponent, ViewroleComponent, AddUpdateRoleComponent],
  imports: [
    CommonModule,
    RolesRoutingModule,
    NgxSpinnerModule,
    FormsModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    NgbModule,
  ]
})
export class RolesModule { }
