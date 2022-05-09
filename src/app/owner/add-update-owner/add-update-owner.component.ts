import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ContactTypeSevice } from 'src/app/contacttype/contacttype.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-add-update-owner',
  templateUrl: './add-update-owner.component.html',
  styleUrls: ['./add-update-owner.component.scss']
})
export class AddUpdateOwnerComponent implements OnInit {
  @ViewChild('myFileInput',{static: false}) myFileInput;
  pageNo: any;
  @ViewChild('myInput', { static: false })
  myInputVariable: any;
  fileToUpload: File = null;
  public _host = environment.url;
  public ownerId: any;
  public response: any;
  conditionalForm: boolean = false;


  public ownerForm: FormGroup;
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
 

    this.ownerId = this._activateRouter.snapshot.params['id'];

    if (this.ownerId) {
      this.conditionalForm = true;
      this.spinner.show();
      this.contactTypService.getOwner(this.ownerId).subscribe((res: any) => {

        if (res.success) {
          this.ownerForm.patchValue({
            owner: res.data.owner,
          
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
    this.ownerForm = this.formBuilder.group({
      owner: ['', Validators.required],
   
    });
  }

  get f() { return this.ownerForm.controls; }




  onSubmit() {

   
    this.submitted=true
    if (!this.ownerForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        let data = this.ownerForm.value
      
        this._contactTypeObservable = this.contactTypService.updateOwner(data, this.ownerId).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Owner Updated Successfully!']
            })
            url = '/owner/owner/' + this.pageNo;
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
        this._contactTypeObservable = this.contactTypService.addOwner(this.ownerForm.value).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Owner Saved Successfully!']
            })
            url = '/owner';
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
