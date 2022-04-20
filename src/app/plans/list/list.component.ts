
import { Component, OnInit } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
// import { ToastrService } from 'ngx-toastr';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { ActivatedRoute, Router } from '@angular/router';
import { PlansService } from '../plans.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  actionType: any = 'active'
  public planData: Array<any> = [];
  public response: any;
  public response2: any;

  totalItems = 0

  rows = [];
  columns = [];
  ColumnMode = ColumnMode;
  _subscriberData: any;
  isLoading: boolean = false;
  isDeleted = false
  page = 1;
  filters: {
    page: number;
    count: number;
    search: string;
    sortBy: string;
    isDeleted: boolean
  } = {
      page: 1,
      count: 5,
      search: '',
      sortBy: 'createdAt desc',
      isDeleted: false
    };


  constructor(
    private spinner: NgxSpinnerService,
    private planService: PlansService,
    private formBuilder: FormBuilder,
    private modalService: NgbModal,
    private router: Router,
    private _activateRouter: ActivatedRoute,
  ) {


    this.planService.actionType.subscribe(res => {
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
  }

  ngOnInit(): void {

    if (this._activateRouter.snapshot.params['page']) {

      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page']);
      this.page = this.filters.page;
      console.log(this.filters.page, typeof (this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });
      this.getPlans();
    } else {
      this.page = 1
      this.getPlans();
    }

  }
  viewUser(userID, type) {
    this.planService.actionType.next(type)
    let route = '/plans/list/' + userID + '/' + this.page;
    this.router.navigate([route]);
  }
  add() {
    let route = '/plans/add/';
    this.planService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID, type) {
    this.planService.actionType.next(type)
    this.planService.activePage.next(this.page)
    let route = '/plans/edit/' + ID + '/' + this.page;
    this.router.navigate([route]);
  }

  /* Function use to remove Crop with crop id */
  remove(ID) {
    if (confirm("Do you want to delete this plan?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'plans'
      }

      this.planService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          // this.toastr.success('Plan Deleted Successfully');
        } else {
          // this.toastr.error('Unable to delete at the moment, Please try again later', 'Error');
        }
        this.getPlans();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  /* Function use to remove Crop with crop id */
  moveBack(ID) {
    if (confirm("Do you want to move back this plan to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'plans'
      }

      this.planService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          // this.toastr.success('Plan Moved Back Successfully');
        } else {
          // this.toastr.error('Unable to move at the moment, Please try again later', 'Error');
        }
        this.getPlans();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  getPlans(page?) {
    this.spinner.show();
    this.isLoading = true;
    this.planData = [];
    this.totalItems = 0
    console.log(page, "=============")
    this._subscriberData = this.planService.getPlans(this.filters).subscribe((response) => {
      if (response.data.length == 0) {
        this.planData = [];
        this.totalItems = response.total;
        this.spinner.hide();
      } else {
        this.planData = response.data.map(data => {
          return {
            id: data._id,
            name: data.name,
            price: data.price,
            seats: data.seats,
            date: data.createdAt,
            status: data.status,
            deletedBy: data.deletedBy,
            deletedAt: data.deletedAt,
            isPublished: data.isPublished
          }
        });
        this.totalItems = response.total;
        this.isLoading = false;
        this.spinner.hide();
      }
    });
  }

  /* Function use to remove Crop with crop id */
  removePermanent(ID) {
    if (confirm("Do you want to delete this plan permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'plans'
      }

      this.planService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          // this.toastr.success('Plan Deleted Successfully');
        } else {
          // this.toastr.error('Unable to delete at the moment, Please try again later', 'Error');
        }
        this.getPlans();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  changeStatus(data, ID) {
    let Status = '';
    let message = 'Do you want to activate this plan ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this plan  ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.planService.status(ID, 'plans', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          // this.toastr.success(res.message);
          this.getPlans();
        } else {
          //// this.toastr.error(res.error.message, 'Error');
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        // this.toastr.error('There are some errors, please try again after some time !', 'Error');
      });
    }
  }

  setPage(e) {
    console.log(e);
    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    // let route = '/users/users/' + this.page;
    // this.router.navigate([route]);
    this.getPlans();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getPlans();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getPlans();
  }

}


