import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { FaqService } from '../faq.service';

@Component({
  selector: 'app-viewfaq',
  templateUrl: './viewfaq.component.html',
  styleUrls: ['./viewfaq.component.scss']
})
export class ViewfaqComponent implements OnInit {

  public _host = environment.url;

  public faqID: any;
  public faq: any = {};
  conditionalForm: boolean = false;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private spinner: NgxSpinnerService,
    private faqService: FaqService) { }

  ngOnInit(): void {
    this.faqID = this._activateRouter.snapshot.params['id'];

    if (this.faqID) {
      this.conditionalForm = true;
      this.spinner.show();
      this.faqService.get(this.faqID).subscribe((res: any) => {
        if (res.success) {
          this.faq = res.faq;
          console.log('this.faq',this.faq);
          
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })        }
        this.spinner.hide();
      },
        error => {
          this.spinner.hide();
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [error]
          })        });
    } else {
      this.conditionalForm = false;
    }
  }




}
