import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { QuestionService } from '../question.service';

@Component({
  selector: 'app-list-questions',
  templateUrl: './list-questions.component.html',
  styleUrls: ['./list-questions.component.scss']
})
export class ListQuestionsComponent implements OnInit {
  actionType = 'active'
  public questionsData: Array<any> = [];
  public response: any;
  public response2: any;
  totalItems: number
  rows = [];
  columns = [];
  ColumnMode = ColumnMode;
  _subscriberData: any;
  isLoading: boolean = false;
  page = 0;
  isDeleted = false
  filters: { page: number; count: number; search: string, isDeleted: boolean } = { page: 1, count: 5, search: '', isDeleted: false };

  constructor(
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private questionService: QuestionService,
    private formBuilder: FormBuilder,
    private router: Router,
    private _activateRouter: ActivatedRoute
  ) {
    this.spinner.show()
    setTimeout(() => {
         this.spinner.hide()
         if (this._activateRouter.snapshot.params['page']) {

          this.filters.page = JSON.parse(this._activateRouter.snapshot.params['page']);
          this.page = this.filters.page;
          Object.assign(this.filters, { page: this.filters.page });
          this.getIntakeQuestions();
        } else {
          this.page = 1
          this.getIntakeQuestions();
        }
        this.questionService.actionType.subscribe(res => {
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
     }, 2000);
   

  }

  ngOnInit(): void {
   
  }
  add() {
    let route = '/intake-question/add/';
    this.questionService.actionType.next('active')
    this.router.navigate([route]);
  }
  edit(ID) {
    this.questionService.actionType.next('active')
    let route = '/intake-question/edit/' + ID + "/" + this.page;
    this.router.navigate([route]);
  }



  /* Function use to remove Crop with crop id */
  remove(ID, type) {
    if (confirm("Do you want to delete this Intake question?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'intakequestions'
      }

      this.questionService.deleteRecord(obj).subscribe((res: any) => {
        if (res.success) {
          
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Intake question Deleted Successfully']
          });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
          });
        }
        this.getIntakeQuestions(type);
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

  /* Function use to remove Crop with crop id */
  removePermanent(ID, type) {
    if (confirm("Do you want to delete this Intake question permanently?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'intakequestions'
      }

      this.questionService.deleteRecordPermanent(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Intake question Deleted Successfully']
          });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to delete at the moment, Please try again later']
          });
        }
        this.getIntakeQuestions(type);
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
  moveBack(ID, type) {
    if (confirm("Do you want to move back this Intake question to listing ?")) {
      this.spinner.show();

      let obj = {
        id: ID,
        model: 'intakequestions'
      }

      this.questionService.moveBackRecord(obj).subscribe((res: any) => {
        if (res.success) {
          this.response = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ['Intake Question Moved Back Successfully']
          });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: ['Unable to move at the moment, Please try again later']
          });
        }
        this.getIntakeQuestions(type);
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

  getIntakeQuestions(type?) {
    this.totalItems = 0
    this.questionsData = []
    this.questionService.actionType.next(type)
    this.spinner.show();
    this.isLoading = true;
    this._subscriberData = this.questionService.geAlltIntakeQuestions(this.filters).subscribe((response) => {
      if (response['data'].length == 0) {
        this.questionsData = [];
        this.isLoading = false;
        this.spinner.hide();
        this.totalItems = response.total;
      } else {
        this.totalItems = response.total
        this.questionsData = response['data'].map(item => {
          let contacttype = "-"
          if(item.contactType){
            contacttype = item.contactType.name
          }

          return {
            id: item._id,
            question: item.question,
            pattern: item.pattern,
            contactType:contacttype,
            date: item.createdAt,
            status: item.status,
            deletedBy: item.deletedBy,
            deletedAt: item.deletedAt
          }
        });
        this.isLoading = false;
        this.spinner.hide();
      }
    });
    this.spinner.hide();
  }

  changeStatus(data, ID) {
    let Status = '';
    let message = 'Do you want to activate this Question ?';
    if (data == 'active') {
      Status = "deactive";
      message = 'Do you want to deactivate this Question ?';
    } else {
      Status = "active";
    }


    if (confirm(message)) {
      this.spinner.show();
      this.questionService.status(ID, 'intakequestions', Status).subscribe((res: any) => {
        if (res.success) {
          this.response2 = res;
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          });
          this.getIntakeQuestions();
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
          messages: ['There are some errors, please try again after some time !']
        });
      });
    }
  }

  setPage(e, type) {

    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    // let route = '/polls/polls/' + this.page;
    // this.router.navigate([route]);
    this.getIntakeQuestions();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getIntakeQuestions();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getIntakeQuestions();
  }

  view(id, type) {
    this.questionService.actionType.next(type)
    let route = '/intake-question/view/' + id + '/' + this.page;
    this.router.navigate([route]);
  }


}
