import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-view',
  templateUrl: './profile-view.component.html',
  styleUrls: ['./profile-view.component.scss']
})
export class ProfileViewComponent implements OnInit {

  public userID: any;
  public data: any = {};
  _observable: any;
  user:any={};
  public _host = environment.url;

  constructor(
    private router : Router,
    private _activateRouter: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private profileService: ProfileService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
  ) { }

    ngOnInit(): void {
      this.data = JSON.parse(localStorage.getItem('user'));
      if (this.data) {
        this.userID = this.data.id;
      }
      this.getUser()
      // this._bs.getUserData().subscribe((res: any) => {
      //   this.user = res;
      // });

      
     

    }

    edit() {
      let route = '/profile/edit';
      this.router.navigate([route]);
    }
  
    getUser(){
      let data={
        id:this.userID
      }
      // console.log(' userID', this.userID);
      this.spinner.show();
      this._observable = this.profileService.getDetail(this.userID).subscribe(res => {
        if (res.success) {
          this.user= res.data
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
  
    ngOnDestroy(): void {
      if (this._observable) {
        this._observable.unsubscribe();
      }
    }

}
