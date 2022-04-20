import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfirmMatch } from 'src/app/shared/confirm-match.validator';
import { AuthService } from '../auth.service';
import { CredentialsService } from '../credentials.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

  public changePassForm: FormGroup;
  submitted = false;
  oldPassTextType: boolean;
  newPassTextType: boolean;
  cnfmPassTextType: boolean;
  _changePassSubscription: any;
  data: any;

  constructor(
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private credentialsService: CredentialsService,
    private router: Router
  ) { this.createForm(); }

  createForm() {
    this.changePassForm = this.formBuilder.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', Validators.required]
    },
      {
        validator: ConfirmMatch('newPassword', 'confirmPassword')
      }
    );
  }

  get f() { return this.changePassForm.controls; }

  ngOnInit(): void {

    this.data = JSON.parse(localStorage.getItem('user'));
    if (this.data) {    
    }else{
      this.router.navigate(['/']);
    }
  }

  toggleOldPassword() {
    this.oldPassTextType = !this.oldPassTextType;
  }

  toggleNewPassword() {
    this.newPassTextType = !this.newPassTextType;
  }

  toggleCnfmPassword() {
    this.cnfmPassTextType = !this.cnfmPassTextType;
  }

  onSubmit() {
    this.submitted = true;
    if (!this.changePassForm.invalid) {
      this.spinner.show();
      this._changePassSubscription = this.authService.changePass(this.changePassForm.value).subscribe(res => {
        if (res.success) {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: [res.message]
          });
          // this.toastr.success(res.message);
          this.logout();
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          });
          //// this.toastr.error(res.error.message, 'Error');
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
          // this.toastr.error(error, 'Error');
        }
      )
    }

  }

  logout() {
    this.credentialsService.logout().subscribe(res => {
      this.router.navigate(['/']);
    });
  }

  ngOnDestroy(): void {
    if (this._changePassSubscription) {
      this._changePassSubscription.unsubscribe();
    }
  }

}
