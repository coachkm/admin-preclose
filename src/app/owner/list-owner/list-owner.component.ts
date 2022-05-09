import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ContactTypeSevice } from 'src/app/contacttype/contacttype.service';


@Component({
  selector: 'app-list-owner',
  templateUrl: './list-owner.component.html',
  styleUrls: ['./list-owner.component.scss']
})
export class ListOwnerComponent implements OnInit {
  actionType = 'active'
  public catData: Array<any> = [];
  public response: any;
  public response2: any;
  totalItems:number = 0;
  rows = [];
  columns = [];
  ColumnMode = ColumnMode;
  _subscriberData: any;
  isLoading: boolean = false;
  page = 0;
  isDeleted = false
  filters: { page: number;count:number; search: string, isDeleted: boolean } = { page: 1,count:5, search: '', isDeleted: false };

  constructor(
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private contactTypeService: ContactTypeSevice,
    private formBuilder: FormBuilder,
    private router: Router,
    private _activateRouter:ActivatedRoute
  ) {
    if(this._activateRouter.snapshot.params['page']){
     
      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page'])  ;
      this.page  = this.filters.page;
      console.log(this.filters.page,typeof(this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });  
      this.getOwners();
    }else{ 
      this.page = 1
      this.getOwners();
    }
    this.contactTypeService.actionType.subscribe(res=>{
      if(res!=='' && res!==undefined && res!==null){
        this.actionType = res
        if(this.actionType=='active'){
          this.filters.isDeleted = false;
        
        }else if(this.actionType=='deleted'){
          this.filters.isDeleted = true;
        }
      }else{
        this.actionType='active'
      }
    })
    console.log('this.actionType0',this.actionType)
   }

  ngOnInit(): void {
  
  }
  add() {
    let route = '/owner/add/';
    this.contactTypeService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID) {
    this.contactTypeService.actionType.next('active')
    let route = '/owner/edit/' + ID+ "/"+this.page;
    this.router.navigate([route]);
  }

  /* Function use to remove Crop with crop id */
  remove(ID,type) {
    if (confirm("Do you want to delete this Owner?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'owner'
      }

      this.contactTypeService.deleteOwner(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Owner Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getOwners(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
       });
      });
    }
  }

  /* Function use to remove Crop with crop id */
  removePermanent(ID,type) {
    if (confirm("Do you want to delete this Owner permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'owner'
      }

      this.contactTypeService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Owner Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getOwners(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['Unable to delete at the moment, Please try again later']
       });
      });
    }
  }

  /* Function use to remove Crop with crop id */
  moveBack(ID,type) {
    if (confirm("Do you want to move back this owner to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'owner'
      }

      this.contactTypeService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Owner Moved Back Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to move at the moment, Please try again later']
         });
        }
        this.getOwners(type);
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: ['There are some errors, please try again after some time !']
       });
      });
    }
  }

  getOwners(type?) { 
    this.totalItems = 0
    this.contactTypeService.actionType.next(type)
    this.spinner.show();
    this.isLoading = true;
    this._subscriberData = this.contactTypeService.getAllOwners(this.filters).subscribe((response) => {
      if (response['data'].length == 0) {
        this.catData = [];
        this.isLoading = false;
        this.spinner.hide();
        this.totalItems = response.total;
      } else {
        this.totalItems = response.total
        this.catData = response['data'].map(cat => {


          return {
            id: cat._id,
            catName: cat.owner,
            date: cat.createdAt,
            status: cat.status,
            deletedBy: cat.deletedBy,
            deletedAt: cat.deletedAt
          }
        });
        this.isLoading = false;
        this.spinner.hide();
      }
    });
  }

  changeStatus(data, ID) {
    let Status = '';
    let message = 'Do you want to activate this Owner ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this Owner ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.contactTypeService.status(ID, 'owner', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
         });
          this.getOwners();
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.message]
         });
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
       });
      });
    }
  }

  setPage(e,type) {
    console.log(e);
    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    // let route = '/category/category/' + this.page;
    // this.router.navigate([route]);
    this.getOwners();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getOwners();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getOwners();
  }

  view(catId, type) {
    this.contactTypeService.actionType.next(type)
    let route = '/owner/view/' + catId + '/' + this.page;
    this.router.navigate([route]);
  }

}
