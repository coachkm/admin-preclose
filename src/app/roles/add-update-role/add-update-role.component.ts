import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { FaqService } from 'src/app/faq/faq.service';
import { environment } from 'src/environments/environment';
import { RolesService } from '../roles.service';

@Component({
  selector: 'app-add-update-role',
  templateUrl: './add-update-role.component.html',
  styleUrls: ['./add-update-role.component.scss']
})
export class AddUpdateRoleComponent implements OnInit {

  pageNo:any;
  public roleId: any;
  public response: any;
  conditionalForm: boolean = false;
  public _host = environment.url;

  public roleForm: FormGroup;
  submitted = false;
  _faqObservable: any;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private spinner: NgxSpinnerService,
    private roleService: RolesService,
    private formBuilder: FormBuilder,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.pageNo = this._activateRouter.snapshot.params['page'];
    this.roleId = this._activateRouter.snapshot.params['id'];

    if (this.roleId) {
      this.conditionalForm = true;
      this.spinner.show();
      this.roleService.get(this.roleId).subscribe((res: any) => {
        if (res.success) {
          this.roleForm.patchValue({
            role: res.data.role
            
      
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
    this.roleForm = this.formBuilder.group({
   
      role: ['', Validators.required],
      
    });
  }

  get f() { return this.roleForm.controls; }


  onSubmit() {
    this.submitted = true;
    if (!this.roleForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        this._faqObservable = this.roleService.update(this.roleForm.value, this.roleId).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Role updated successfully!']
            })
            this.spinner.hide();

            url = '/roles';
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
        this._faqObservable = this.roleService.add(this.roleForm.value).subscribe(res => {
          let url;
          if (res.success) {

            url = '/roles';
            this.router.navigate([url]);
            this.spinner.hide();

              this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Role added successfully!']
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
