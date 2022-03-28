import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { RolesService } from '../roles.service';

@Component({
  selector: 'app-viewrole',
  templateUrl: './viewrole.component.html',
  styleUrls: ['./viewrole.component.scss']
})
export class ViewroleComponent implements OnInit {

  public _host = environment.url;

  public roleId: any;
  public roleData: any = {};
  conditionalForm: boolean = false;

  constructor(
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,

    private spinner: NgxSpinnerService,
    private roleService: RolesService) { }

  ngOnInit(): void {
    this.roleId = this._activateRouter.snapshot.params['id'];

    if (this.roleId) {
      this.conditionalForm = true;
      this.spinner.show();
      this.roleService.get(this.roleId).subscribe((res: any) => {
        if (res.success) {
         this.roleData = res.data;
          
        } else {
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          })        }
        this.spinner.hide();
      },
        error => {
          this.spinner.hide();
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [error]
          })        });
    } else {
      this.conditionalForm = false;
    }
  }

}
