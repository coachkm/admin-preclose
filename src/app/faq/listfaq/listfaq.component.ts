import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerService } from 'ngx-spinner';
import { ColumnMode } from '@swimlane/ngx-datatable';

import { FaqService } from '../faq.service';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';

@Component({
  selector: 'app-listfaq',
  templateUrl: './listfaq.component.html',
  styleUrls: ['./listfaq.component.scss']
})
export class ListfaqComponent implements OnInit {
  actionType:any = 'active'
  public faqData: Array<any> = [];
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
    private faqService: FaqService,
    private formBuilder: FormBuilder,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private modalService: NgbModal,
    private router: Router,
    private _activateRouter:ActivatedRoute
  ) {
    this.faqService.actionType.subscribe(res=>{
     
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
      this.getFaqs(); 
    }else{ 
      this.page = 1
      this.getFaqs(); 
    } 
    
  }

  edit(ID,type) {
    this.faqService.actionType.next(type)
    let route = '/faq/edit/' + ID+"/"+this.page;
    this.router.navigate([route]);
  }
  add() {
    let route = '/faq/add/';
    this.faqService.actionType.next('active')
    this.router.navigate([route]);
  }
  view(ID,type) {  
    console.log("ID",ID);
     
    this.faqService.actionType.next(type) 
    let route = '/faq/view/' + ID+ "/"+this.page;
  
    this.router.navigate([route]);
  }

  remove(ID) {
    if (confirm("Do you want to delete this FAQ ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'faq'
      }

      this.faqService.deleteRecord(obj).subscribe((res: any) => {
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
        this.getFaqs();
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
    if (confirm("Do you want to move back this FAQ to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'faq'
      }

      this.faqService.moveBackRecord(obj).subscribe((res: any) => {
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
        this.getFaqs();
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

  getFaqs() {
    this.spinner.show();
   
    this._subscriberData = this.faqService.getAllFaqs(this.filters).subscribe((response) => {
      if (response.data.length == 0) {
        this.faqData = [];
        this.totalItems = response.total
      } else {
        this.totalItems = response.total
        this.faqData = response.data.map(cat => {
          return {
            id: cat._id,
            question: cat.question,
            answer: cat.answer,
            status: cat.status,
            deletedBy: cat.deletedBy,
            createdAt: cat.createdAt,
            deletedAt: cat.deletedAt
          }
        });
      } 
      console.log(this.faqData,'this.faqData');
      
      this.spinner.hide();
    });
  }

  removePermanent(ID) {
    if (confirm("Do you want to delete this FAQ permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'faq'
      }

      this.faqService.deleteRecordPermanent(obj).subscribe((res: any) => {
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
        this.getFaqs();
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
    let message = 'Do you want to activate this FAQ ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this FAQ ?';
    } else {
      Status = "active";
    }

    if (confirm(message)) {
      this.spinner.show();
      this.faqService.status(ID, 'faq', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          })
          this.getFaqs();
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
    this.getFaqs();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getFaqs();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getFaqs();
  }
}
