import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { FaqService } from '../faq.service';

@Component({
  selector: 'app-addfaq',
  templateUrl: './addfaq.component.html',
  styleUrls: ['./addfaq.component.scss']
})
export class AddfaqComponent implements OnInit {

  pageNo:any;
  public faqID: any;
  public response: any;
  conditionalForm: boolean = false;
  public _host = environment.url;

  public faqForm: FormGroup;
  submitted = false;
  _faqObservable: any;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private spinner: NgxSpinnerService,
    private faqService: FaqService,
    private formBuilder: FormBuilder,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.pageNo = this._activateRouter.snapshot.params['page'];
    this.faqID = this._activateRouter.snapshot.params['id'];

    if (this.faqID) {
      this.conditionalForm = true;
      this.spinner.show();
      this.faqService.get(this.faqID).subscribe((res: any) => {
        if (res.success) {
          this.faqForm.patchValue({
            question: res.faq.question.replace(/<.*?>/g, ''),
            answer: res.faq.answer.replace(/<.*?>/g, ''),
      
          });
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
         });
        }
        this.spinner.hide();
      },
        error => {
          this.spinner.hide();
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [error]
         });
        });
    } else {
      this.conditionalForm = false;
    }

  }

  createForm() {
    this.faqForm = this.formBuilder.group({
   
      question: ['', Validators.required],
      answer: ['', Validators.required]
    });
  }

  get f() { return this.faqForm.controls; }


  onSubmit() {
    this.submitted = true;
    if (!this.faqForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        this._faqObservable = this.faqService.update(this.faqForm.value, this.faqID).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['FAQ updated successfully!']
            })
            this.spinner.hide();

            url = '/faq';
            this.router.navigate([url]);
          } else {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [res.error.message]
           })
          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();

            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error]
           })
          });

      } else {
        this._faqObservable = this.faqService.add(this.faqForm.value).subscribe(res => {
          let url;
          if (res.code ==200) {

            url = '/faq';
            this.router.navigate([url]);
            this.spinner.hide();

              this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['FAQ added successfully!']
            })
            
          } else {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [res.error.message]
           })
          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error]
           })
          });
      }
    }
  }


  ngOnDestroy(): void {
    if (this._faqObservable) {
      this._faqObservable.unsubscribe();
    }
  }




}
