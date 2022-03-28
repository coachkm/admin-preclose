import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  public adminLoginForm: FormGroup;
  submitted = false;
  public rememberMe: boolean = false;
  _loginObservable: any;
  passwordType: boolean;
  role: any = "";

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private spinner: NgxSpinnerService,
    private authService: AuthService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
  ) {
    this.createForm();
    if (localStorage.getItem('remember') && (localStorage.getItem('rememberPass'))) {
      this.adminLoginForm.patchValue({
        email: localStorage.getItem('remember'),
        password: localStorage.getItem('rememberPass')
      });
    }

    if (localStorage.getItem('credentials')) {
      let localData = JSON.parse(localStorage.getItem('credentials'));
      if (localData.access_token) {
        this.router.navigate(['/dashboard']);

      } else {
        this.router.navigate(['/']);

      }
    }
  }

  ngOnInit(): void {

  }

  markRemember() {
    this.rememberMe = !this.rememberMe;
  }

  createForm() {
    this.adminLoginForm = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", Validators.required],
      remember: [""],
    });
  }

  get f() {
    return this.adminLoginForm.controls;
  }

  togglePassword() {
    this.passwordType = !this.passwordType;
  }

  onSubmit() {
    this.submitted = true;
    if (!this.adminLoginForm.invalid) {

      this.spinner.show();
      this._loginObservable = this.authService
        .login(this.adminLoginForm.value)
        .subscribe(
          (res) => {
            if (res.success) {


              this.role = res.data.role;
              if (this.rememberMe == true) {
                localStorage.setItem(
                  "rememberPass",
                  this.adminLoginForm.value.password
                );
                localStorage.setItem("remember", this.adminLoginForm.value.email);
              } else {
                localStorage.removeItem("remember");
                localStorage.removeItem("rememberPass");
              }
              this.submitted = false
              this.adminLoginForm.reset();
              this.router.navigate(["/dashboard"]);
            } else {
              this.ngxNotificationMsgService.open({
                status: NgxNotificationStatusMsg.FAILURE,
                header: '',
                messages: [res.error.message]
              });

            }



            this.spinner.hide();
          },
          (error) => {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error]
            });
            this.spinner.hide();

          }
        );
    }
  }


  ngOnDestroy(): void {
    if (this._loginObservable) {
      this._loginObservable.unsubscribe();
    }
  }

}
