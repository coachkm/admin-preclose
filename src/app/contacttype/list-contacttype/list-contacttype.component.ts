import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ContactTypeSevice } from '../contacttype.service';

@Component({
  selector: 'app-list-contacttype',
  templateUrl: './list-contacttype.component.html',
  styleUrls: ['./list-contacttype.component.scss']
})
export class ListContacttypeComponent implements OnInit {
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
    this.spinner.show();
    if(this._activateRouter.snapshot.params['page']){
     
      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page'])  ;
      this.page  = this.filters.page;
      console.log(this.filters.page,typeof(this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });  
      this.getContactType();
    }else{ 
      this.page = 1
      this.getContactType();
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
    let route = '/contacttype/add/';
    this.contactTypeService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID) {
    this.contactTypeService.actionType.next('active')
    let route = '/contacttype/edit/' + ID+ "/"+this.page;
    this.router.navigate([route]);
  }

  /* Function use to remove Crop with crop id */
  remove(ID,type) {
    if (confirm("Do you want to delete this Contact type?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'contacttype'
      }

      this.contactTypeService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Contact type Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getContactType(type);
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
    if (confirm("Do you want to delete this Contact type permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'contacttype'
      }

      this.contactTypeService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Contact type Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getContactType(type);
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
    if (confirm("Do you want to move back this contact type to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'contacttype'
      }

      this.contactTypeService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Contact type Moved Back Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to move at the moment, Please try again later']
         });
        }
        this.getContactType(type);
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

  getContactType(type?) { 
    this.totalItems = 0
    this.contactTypeService.actionType.next(type)
    this.spinner.show();
    this.isLoading = true;
    this._subscriberData = this.contactTypeService.getAllCategory(this.filters).subscribe((response) => {
      if (response['data'].length == 0) {
        this.catData = [];
        this.isLoading = false;
        this.spinner.hide();
        this.totalItems = response.total;
      } else {
        this.totalItems = response.total
        this.catData = response['data'].map(cat => {

          if(cat.parentCategory){
          var  parentCategory = cat.parentCategory.name
          }
          return {
            id: cat._id,
            catName: cat.name,
            date: cat.createdAt,
            status: cat.status,
            parentCategory: parentCategory,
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
    let message = 'Do you want to activate this Contact type ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this Contact type ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.contactTypeService.status(ID, 'contacttype', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
         });
          this.getContactType();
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
    this.getContactType();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getContactType();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getContactType();
  }

  view(catId, type) {
    this.contactTypeService.actionType.next(type)
    let route = '/contacttype/view/' + catId + '/' + this.page;
    this.router.navigate([route]);
  }

}
