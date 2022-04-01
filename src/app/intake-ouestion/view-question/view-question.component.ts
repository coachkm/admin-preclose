import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { QuestionService } from '../question.service';

@Component({
  selector: 'app-view-question',
  templateUrl: './view-question.component.html',
  styleUrls: ['./view-question.component.scss']
})
export class ViewQuestionComponent implements OnInit {

 
  activePage:any;
  questionId: any;
  questionData:any={};
  public _host = environment.url;
  constructor(
    private questionService: QuestionService,
    private spinner: NgxSpinnerService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private _activateRouter: ActivatedRoute
  ) { }

  ngOnInit() {
    this.questionId = this._activateRouter.snapshot.params['id'];
    this.activePage = this._activateRouter.snapshot.params['page']; 
    this.pollDetail();
  }

  pollDetail(){
    this.spinner.show();
    this.questionService.get(this.questionId).subscribe((res: any) => {
      if (res.success) {
      this.questionData = res.data;
        
      } else {
      //   this.ngxNotificationMsgService.open({
      //     status: NgxNotificationStatusMsg.FAILURE,
      //     header: '',
      //     messages: [res.error.message]
      //  });
      }
      this.spinner.hide();
    },
      error => {
        this.spinner.hide();
  
      //   this.ngxNotificationMsgService.open({
      //     status: NgxNotificationStatusMsg.FAILURE,
      //     header: '',
      //     messages: [error]
      //  });
      });
  }

}
