import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  public forgotForm: FormGroup;
	submitted :boolean= false;
	_authSubscription: any;

	constructor(
	    private formBuilder: FormBuilder,
    private spinner: NgxSpinnerService,
    private authService: AuthService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private router: Router
	) {
		this.createForm();
	}

	ngOnInit(): void {
	
	}



	createForm() {
		this.forgotForm = this.formBuilder.group({
		  email: ['', [Validators.required, Validators.email]]
		});
	  }

	  get f() { return this.forgotForm.controls; }


	onSubmit() {
		this.submitted = true;
		if (!this.forgotForm.invalid) {
		  let data = {
			email: this.forgotForm.controls.email.value,
			// roles: ["admin", "sub_admin", "coach"]
		  }
		  this.spinner.show();
		  this._authSubscription = this.authService.sendEmail(data).subscribe(res => {
			if (res.success) {
			  this.forgotForm.reset();
			  this.submitted = false;
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.SUCCESS,
          header: '',
          messages: [res.message]
       });
			  // this.toastr.success(res.message);
			  this.router.navigate(['/auth/reset-password']);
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
			}
		  );
	
		}
	  }

  
	  ngOnDestroy(): void {
		if (this._authSubscription) {
		  this._authSubscription.unsubscribe();
		}
	  }

}
