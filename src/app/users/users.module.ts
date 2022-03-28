import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UsersRoutingModule } from './users-routing.module';
import { UsersListingComponent } from './users-listing/users-listing.component';
import { AddUpdateUsersComponent } from './add-update-users/add-update-users.component';
import { ViewUsersComponent } from './view-users/view-users.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsersService } from './users.service';
@NgModule({
  declarations: [UsersListingComponent, AddUpdateUsersComponent, ViewUsersComponent],
  imports: [
    CommonModule,
    UsersRoutingModule,
    NgxDatatableModule,
    NgxSpinnerModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [UsersService]
})
export class UsersModule { }
