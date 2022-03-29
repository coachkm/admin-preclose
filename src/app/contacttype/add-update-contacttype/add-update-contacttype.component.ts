import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { ContactTypeSevice } from '../contacttype.service';


@Component({
  selector: 'app-add-update-contacttype',
  templateUrl: './add-update-contacttype.component.html',
  styleUrls: ['./add-update-contacttype.component.scss']
})
export class AddUpdateContacttypeComponent implements OnInit {
  @ViewChild('myFileInput',{static: false}) myFileInput;
  pageNo: any;
  @ViewChild('myInput', { static: false })
  myInputVariable: any;
  fileToUpload: File = null;
  public _host = environment.url;
  public contactTypeId: any;
  public response: any;
  conditionalForm: boolean = false;


  public contactTypeForm: FormGroup;
  submitted = false;
  _contactTypeObservable: any;


  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private contactTypService: ContactTypeSevice,
    private formBuilder: FormBuilder
  ) {
    this.pageNo = this._activateRouter.snapshot.params['page'];
    this.createForm();
  }

  ngOnInit(): void {
 

    this.contactTypeId = this._activateRouter.snapshot.params['id'];

    if (this.contactTypeId) {
      this.conditionalForm = true;
      this.spinner.show();
      this.contactTypService.getCat(this.contactTypeId).subscribe((res: any) => {

        if (res.success) {
          this.contactTypeForm.patchValue({
            name: res.data.name,
          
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
    this.contactTypeForm = this.formBuilder.group({
      name: ['', Validators.required],
   
    });
  }

  get f() { return this.contactTypeForm.controls; }




  onSubmit() {

   
    this.submitted=true
    if (!this.contactTypeForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        let data = this.contactTypeForm.value
      
        this._contactTypeObservable = this.contactTypService.update(data, this.contactTypeId).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Contact Type Updated Successfully!']
            })
            url = '/contacttype/contacttype/' + this.pageNo;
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
            // this.toastr.error(error, 'Error');
          });

      } else {
        this._contactTypeObservable = this.contactTypService.add(this.contactTypeForm.value).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Contact Type Saved Successfully!']
            })
            url = '/contacttype';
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
            // this.toastr.error(error, 'Error');
          });
      }
    }
  }




  ngOnDestroy(): void {
    if (this._contactTypeObservable) {
      this._contactTypeObservable.unsubscribe();
    }
  }

 



}
