import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { CategoryService } from '../category.service';

@Component({
  selector: 'app-category-listing',
  templateUrl: './category-listing.component.html',
  styleUrls: ['./category-listing.component.scss']
})
export class CategoryListingComponent implements OnInit {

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
    private catService: CategoryService,
    private formBuilder: FormBuilder,
    private router: Router,
    private _activateRouter:ActivatedRoute
  ) {
    if(this._activateRouter.snapshot.params['page']){
     
      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page'])  ;
      this.page  = this.filters.page;
      console.log(this.filters.page,typeof(this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });  
      this.getCategory();
    }else{ 
      this.page = 1
      this.getCategory();
    }
    this.catService.actionType.subscribe(res=>{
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
    let route = '/category/add/';
    this.catService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID) {
    this.catService.actionType.next('active')
    let route = '/category/edit/' + ID+ "/"+this.page;
    this.router.navigate([route]);
  }

  /* Function use to remove Crop with crop id */
  remove(ID,type) {
    if (confirm("Do you want to delete this category?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'category'
      }

      this.catService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Category Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getCategory(type);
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
    if (confirm("Do you want to delete this category permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'category'
      }

      this.catService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Category Deleted Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
         });
        }
        this.getCategory(type);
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
    if (confirm("Do you want to move back this category to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'category'
      }

      this.catService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Category Moved Back Successfully']
         });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to move at the moment, Please try again later']
         });
        }
        this.getCategory(type);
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

  getCategory(type?) { 
    this.totalItems = 0
    this.catService.actionType.next(type)
    this.spinner.show();
    this.isLoading = true;
    this._subscriberData = this.catService.getAllCategory(this.filters).subscribe((response) => {
      if (response['data'].length == 0) {
        this.catData = [];
        this.isLoading = false;
        this.spinner.hide();
        this.totalItems = response.total;
      } else {
        this.totalItems = response.total
        this.catData = response['data'].map(cat => {

          // if (cat && cat.parent_id && cat.parent_id.name && cat.sub_parent_id && cat.sub_parent_id.name) {
          //   return {
          //     id: cat.id,
          //     catName: cat.name,
          //     date: cat.createdAt,
          //     status: cat.status,
          //     catParent: cat.parent_id.name,
          //     catSubParent: cat.sub_parent_id.name,
          //     deletedAt: cat.deletedAt,
          //     deletedBy: cat.deletedBy
          //   }
          // }

          // if (cat && cat.type && cat.type.name) {
          //   return {
          //     id: cat.id,
          //     catName: cat.name,
          //     date: cat.createdAt,
          //     status: cat.status,
          //     catType: cat.type.name,
          //     deletedAt: cat.deletedAt,
          //     deletedBy: cat.deletedBy
          //   }
          // }

          // if (cat && cat.parent_id && cat.parent_id.name) {
          //   return {
          //     id: cat.id,
          //     catName: cat.name,
          //     date: cat.createdAt,
          //     status: cat.status,
          //     catParent: cat.parent_id.name,
          //     deletedAt: cat.deletedAt,
          //     deletedBy: cat.deletedBy
          //   }
          // }

          // if (cat && cat.sub_parent_id && cat.sub_parent_id.name) {
          //   return {
          //     id: cat.id,
          //     catName: cat.name,
          //     date: cat.createdAt,
          //     status: cat.status,
          //     catSubParent: cat.sub_parent_id.name,
          //     deletedAt: cat.deletedAt,
          //     deletedBy: cat.deletedBy,
          //   }
          // }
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
    let message = 'Do you want to activate this category ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this category ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.catService.status(ID, 'category', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
         });
          this.getCategory();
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
    this.getCategory();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getCategory();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getCategory();
  }

  view(catId, type) {
    this.catService.actionType.next(type)
    let route = '/category/view/' + catId + '/' + this.page;
    this.router.navigate([route]);
  }

}
