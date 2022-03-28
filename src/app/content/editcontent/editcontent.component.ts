import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { ContentService } from '../content.service';

@Component({
  selector: 'app-editcontent',
  templateUrl: './editcontent.component.html',
  styleUrls: ['./editcontent.component.scss']
})
export class EditcontentComponent implements OnInit {

  public contentID: any;
  public response: any;
  public _host = environment.url;

  public contentForm: FormGroup;
  submitted = false;
  _contObservable: any;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    // private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private contService: ContentService,
    private formBuilder: FormBuilder,
  ) {
    this.createForm();
  }

  ngOnInit(): void {  
    this.contentID = this._activateRouter.snapshot.params['slug'];

    if (this.contentID) {
      this.spinner.show();
      this.contService.get(this.contentID).subscribe((res: any) => {
        if (res.code == 200) {
          this.contentForm.patchValue({
            slug: res.data.slug,
            description: res.data.description,
            meta_title: res.data.meta_title,
            meta_description: res.data.meta_description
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
     
    }

  }

  createForm() {
    this.contentForm = this.formBuilder.group({
      // slug: ['', Validators.required],
      description: ['', Validators.required],
      meta_title: ['', Validators.required],
      meta_description: ['', Validators.required],

    });
  }

  get f() { return this.contentForm.controls; }


  onSubmit() {
    this.submitted = true;
    if (!this.contentForm.invalid) {
      this.spinner.show();
      let data = this.contentForm.value;
      data['slug'] = this.contentID;
        this._contObservable = this.contService.update(this.contentForm.value).subscribe(res => {
          let url;
          if (res.code == 200) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: [res.message]
           });
            url = '/content';
            this.router.navigate([url]);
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

     
       
    }
  }


  ngOnDestroy(): void {
    if (this._contObservable) {
      this._contObservable.unsubscribe();
    }
  }




}
