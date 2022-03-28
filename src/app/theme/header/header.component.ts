import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { CredentialsService } from 'src/app/auth/credentials.service';
import { BehaviorService } from 'src/app/shared/behavior.service';
import { SharedService } from 'src/app/shared/shared.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  public _host = environment.url;
  updateData: any;
  public userID: any;
  public user: any = {};
  @Input() tooglebutton: any;
  @Output() Layout = new EventEmitter<any>();
  constructor(
    private credentialsService: CredentialsService,
    private router: Router,
    public _bs: BehaviorService,
    public sharedService: SharedService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
  ) { }
  ngOnInit() {
    this.user = JSON.parse(localStorage.getItem('user'));
    if (this.user) {
      this.userID = this.user.id;
    }
    this._bs.getUserData().subscribe((res: any) => {
      this.updateData = res;
      if (res.firstName)
        localStorage.setItem("user", JSON.stringify(this.updateData));
    });
  
}

 
  logout() {
    // this.sharedService.logout().subscribe(res=>{
      // if(res.success){
        this.credentialsService.logout().subscribe(res => {
        console.log(res);
        });
        this.router.navigate(['/']);
      // }
      // else{
      //   this.ngxNotificationMsgService.open({
      //     status: NgxNotificationStatusMsg.FAILURE,
      //     header: '',
      //     messages: [res.error.message]
      //  });
      // }
    // },
    // error=>{
    //   this.ngxNotificationMsgService.open({
    //     status: NgxNotificationStatusMsg.FAILURE,
    //     header: '',
    //     messages: [error]
    //  });
    // }
    // )
   
    // this.toastr.success("Logout Successfully", "Success");
  }

  changeSidebar(){
    this.tooglebutton = !this.tooglebutton
    this.Layout.emit(this.tooglebutton);
  }

}
