import { Injectable } from "@angular/core";
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { AuthService } from '../auth/auth.service';
import { Observable, throwError } from 'rxjs';

import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CredentialsService } from "../auth/credentials.service";
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from "ngx-notification-msg";

@Injectable()

export class ErrorInterceptor implements HttpInterceptor {

    constructor(private readonly ngxNotificationMsgService: NgxNotificationMsgService,private credentialService: CredentialsService,public router: Router, private authenticationService: AuthService) { }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(catchError(err => {
          console.log('error',err)
            if (err.status === 401) {
              console.log("Authorization Error")
              this.credentialService.logout();
              this.router.navigateByUrl('/');
                if (err.error.message && err.error.message!==''){
                //   this.ngxNotificationMsgService.open({
                //     status: NgxNotificationStatusMsg.FAILURE,
                //     header: '',
                //     messages: [err.error.message]
                //  });
                  // this.toastr.error(err.error.message,'Error');
                }else if (err.error.error.message && err.error.error.message !== "") {
                //   this.ngxNotificationMsgService.open({
                //     status: NgxNotificationStatusMsg.FAILURE,
                //     header: '',
                //     messages: [err.error.error.message]
                //  });
                    // this.toastr.error(err.error.error.message,'Error');
                  }  
                  
                this.credentialService.logout();
                this.router.navigateByUrl('/');
                return throwError(err);
            }else  if (err.status == 400) {
              if (err.error.message && err.error.message!==''){
                // this.toastr.error(err.error.message,'Error');
              }else if (err.error.error.message && err.error.error.message !== "") {
                  // this.toastr.error(err.error.error.message,'Error');
                }  
              }else  if (err.status == 404) { 
                console.log('error 33',err.error)
                if (err.error.message && err.error.message!==''){
                //   this.ngxNotificationMsgService.open({
                //     status: NgxNotificationStatusMsg.FAILURE,
                //     header: '',
                //     messages: [err.error.message]
                //  });
                } else  if (err.error.error.message && err.error.error.message !== "") {
                //   this.ngxNotificationMsgService.open({
                //     status: NgxNotificationStatusMsg.FAILURE,
                //     header: '',
                //     messages: [err.error.error.message]
                //  });
                } 
                
              }else if (err.status === 500) {
                if (err.error.message!==''){
                    // this.toastr.error(err.error.message,'Error');
                  }else if (err.error.error.message !== "") {
                      // this.toastr.error(err.error.error.message,'Error');
                    } 
            }
            // const error = err.error.message || err.code;
            return throwError(err.error);
        }))
    }
}