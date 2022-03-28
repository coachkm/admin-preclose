import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { FaqService } from 'src/app/faq/faq.service';
import { RolesService } from '../roles.service';

@Component({
  selector: 'app-list-roles',
  templateUrl: './list-roles.component.html',
  styleUrls: ['./list-roles.component.scss']
})
export class ListRolesComponent implements OnInit {
  actionType:any = 'active'
  public rolesData: Array<any> = [];
  public response: any;
  public response2: any;
  totalItems:number
  rows = [];
  columns = [];
  ColumnMode = ColumnMode;
  _subscriberData: any;
  isLoading: boolean = false;
  page = 1;
  isDeleted = false
  filters: { page: number;count:number; search: string, isDeleted: boolean } = { page: 1,count:5, search: '', isDeleted: false };

  constructor(
    private spinner: NgxSpinnerService,
    private roleService: RolesService,
    private formBuilder: FormBuilder,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private modalService: NgbModal,
    private router: Router,
    private _activateRouter:ActivatedRoute
  ) {
    this.roleService.actionType.subscribe(res=>{
     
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
   
    console.log('this.actionType',this.actionType)
   }

  ngOnInit(): void {
    if(this._activateRouter.snapshot.params['page']){
     
      this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page'])  ;
      this.page  = this.filters.page;
      console.log(this.filters.page,typeof(this._activateRouter.snapshot.params['page']))
      Object.assign(this.filters, { page: this.filters.page });  
      this.getAllRoles(); 
    }else{ 
      this.page = 1
      this.getAllRoles(); 
    } 
    
  }

  edit(ID,type) {
    this.roleService.actionType.next(type)
    let route = '/roles/edit/' + ID+"/"+this.page;
    this.router.navigate([route]);
  }
  add() {
    let route = '/roles/add/';
    this.roleService.actionType.next('active')
    this.router.navigate([route]);
  }
  view(ID,type) {  
    console.log("ID",ID);
     
    this.roleService.actionType.next(type) 
    let route = '/roles/view/' + ID+ "/"+this.page;
  
    this.router.navigate([route]);
  }

  remove(ID) {
    if (confirm("Do you want to delete this Role ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'faq'
      }

      this.roleService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          })
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })
        }
        this.getAllRoles();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
        })
      });
    }
  }

  moveBack(ID) {
    if (confirm("Do you want to move back this Role to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'roles'
      }

      this.roleService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          })
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })
        }
        this.getAllRoles();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
        })
      });
    }
  }

  getAllRoles() {
    this.spinner.show();
   
    this._subscriberData = this.roleService.getAllRoles(this.filters).subscribe((response) => {
      if (response.data.length == 0) {
        this.rolesData = [];
        this.totalItems = response.total
      } else {
        this.totalItems = response.total
        this.rolesData = response.data.map(cat => {
          return {
            id: cat._id,
            role: cat.role,          
            deletedBy: cat.deletedBy,
            createdAt: cat.createdAt,
            deletedAt: cat.deletedAt
          }
        });
      } 
     
      
      this.spinner.hide();
    });
  }

  removePermanent(ID) {
    if (confirm("Do you want to delete this Role permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'roles'
      }

      this.roleService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          })
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })
        }
        this.getAllRoles();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
        })
      });
    }
  }

  changeStatus(data, ID) {
    let Status = '';
    let message = 'Do you want to activate this Role ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this Role ?';
    } else {
      Status = "active";
    }

    if (confirm(message)) {
      this.spinner.show();
      this.roleService.status(ID, 'faq', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          })
          this.getAllRoles();
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();

        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
        })
      });
    }
  }

  setPage(e) {
    console.log(e);
    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    let route = '/faq/faq/' + this.page;
    this.router.navigate([route]);
    this.getAllRoles();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getAllRoles();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getAllRoles();
  }

}
