import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode, id } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-users-listing',
  templateUrl: './users-listing.component.html',
  styleUrls: ['./users-listing.component.scss']
})
export class UsersListingComponent implements OnInit {
  actionType: any = 'active'
  _host = environment.url
  public userData: Array<any> = [];
  public response: any;
  public response2: any;
  verifyActionModal: boolean = false;
  rows = [];
  columns = [];
  actionuserId: any;
  public rejectMessage: any = '';
  rejectSubmitted: boolean = false;
  ColumnMode = ColumnMode;
  _subscriberData: any;
  role: any = '';
  isLoading: boolean = false;
  page = 1;
  today:any=new Date()
  totalItems: number
  isDeleted = false
  filters: { page: number; count: number; search: string, isDeleted: boolean } = { page: this.page, count: 5, search: '', isDeleted: false };

  constructor(

    private spinner: NgxSpinnerService,
    private userService: UsersService,
    private formBuilder: FormBuilder,
    // private modalService: NgbModal,
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
  ) {

console.log(this.today);

    this.userService.actionType.subscribe(res => {
      if (res !== '' && res !== undefined && res !== null) {
        this.actionType = res
        if (this.actionType == 'active') {
          this.filters.isDeleted = false;

        } else if (this.actionType == 'deleted') {
          this.filters.isDeleted = true;
        }
      } else {
        this.actionType = 'active'
      }
    })
    console.log(this.actionType);
  }

  ngOnInit(): void {
    if (this._activateRouter.snapshot.params['page']) {

      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page']);
      this.page = this.filters.page;
      console.log(this.filters.page, typeof (this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });
      this.getUsers();
    } else {
      this.page = 1
      this.getUsers();
    }

  }
  filterData(value) {
    this.role = "";
    if (value === "" || value === "all") {
      delete this.filters['role'];
      this.getUsers();
    } else {
      this.role = value
      Object.assign(this.filters, { role: value });
      // this.role = value;  
      this.getUsers();
    }
    console.log('this.role', this.role)
  }
  viewUser(userID, type) {
    this.userService.actionType.next(type)
    let route = '/users/view/' + userID + '/' + this.page;
    this.router.navigate([route]);
  }
  add() {
    let route = '/users/add/';
    this.userService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID, type) {
    this.userService.actionType.next(type)
    this.userService.activePage.next(this.page)
    let route = '/users/edit/' + ID + '/' + this.page;
    this.router.navigate([route]);
  }

  /* Function use to remove Crop with crop id */
  remove(ID, type) {
    if (confirm("Do you want to delete this user?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'users'
      }

      this.userService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['User Deleted Successfully']
          });
          // this.toastr.success('User Deleted Successfully');
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
          });
          // this.toastr.error('Unable to delete at the moment, Please try again later', 'Error');
        }
        this.getUsers(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
        });
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  /* Function use to remove Crop with crop id */
  moveBack(ID, type) {
    if (confirm("Do you want to move back this user to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'users'
      }

      this.userService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['User Moved Back Successfully']
          });
          // this.toastr.success('User Moved Back Successfully');
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to move at the moment, Please try again later']
          });
          // this.toastr.error('Unable to move at the moment, Please try again later', 'Error');
        }
        this.getUsers(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
        });
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  getUsers(type?) {
    this.userService.actionType.next(type)
    this.spinner.show();
    this.isLoading = true;
    if (this.role) {
      Object.assign(this.filters, { role: this.role });
    }
    this._subscriberData = this.userService.getAllUsers(this.filters).subscribe((response) => {
      if (response.data.length == 0) {
        this.userData = [];
        this.isLoading = false;
        this.totalItems = response.total;
        this.spinner.hide();
      } else {
        this.totalItems = response.total
        this.userData = response.data.map(item => {
          return {
            id: item._id,
            name: item.fullName,
            email: item.email,
            role: item.role,
            verified: item.isDocument_verified,
            documents: item.documents,
            date: item.createdAt,
            status: item.status,
            deletedBy: item.deletedBy,
            deletedAt: item.deletedAt,
            validupto:item.validupto,
            access:(item.validupto<this.today || item.validupto==null || item.validupto=='') ? 'Give Access':'Restricted'
          }
        });
        this.isLoading = false;
        this.spinner.hide();
      }
    }, error => {
      this.ngxNotificationMsgService.open({
        status: NgxNotificationStatusMsg.FAILURE,
        header: '',
        messages: [error]
      });
    });
  }

  /* Function use to remove Crop with crop id */
  removePermanent(ID, type) {
    if (confirm("Do you want to delete this user permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'users'
      }

      this.userService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['User Deleted Successfully']
          });
          // this.toastr.success('User Deleted Successfully');
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
          });
          // this.toastr.error('Unable to delete at the moment, Please try again later', 'Error');
        }
        this.getUsers(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
        });
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  changeStatus(data, ID) {
    let Status = '';
    let message = 'Do you want to activate this user ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this user ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.userService.status(ID, 'users', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          });
          // this.toastr.success(res.message);
          this.getUsers();
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          });
          //// this.toastr.error(res.error.message, 'Error');
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
        });
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }
  changeAccess(data, ID) {
    console.log(data);
    console.log();

    
    let Status = '';
    let message = 'Do you want to  Give Access this user  ?';
    if (data.validupto == null) {
      Status = "activate";
      message = 'Do you want to Restrict this user ?';
    } else {
      Status = "deactivate";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.userService.statusAccess(ID, Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          });
          // this.toastr.success(res.message);
          this.getUsers();
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          });
          //// this.toastr.error(res.error.message, 'Error');
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
        });
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  setPage(e, type) {
    console.log(e);
    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    // let route = '/users/users/' + this.page;
    // this.router.navigate([route]);

    this.getUsers(type);
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getUsers();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getUsers();
  }

  export() {
    this.spinner.show()
    this.userService.export(this.role).subscribe(res => {
      this.spinner.hide();
      window.open(res.path, "_blank");
      // const blob = new Blob([res], { type: 'application/octet-stream' });
      // var link = document.createElement('a');
      // link.href = window.URL.createObjectURL(blob);
      // link.download = this.role+"Data"+Date.now()+".xlsx";
      // link.click();
    },
      error => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [error]
        });
      }
    )
  }


}
