import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { ContentService } from '../content.service';

@Component({
  selector: 'app-viewcontent',
  templateUrl: './viewcontent.component.html',
  styleUrls: ['./viewcontent.component.scss']
})
export class ViewcontentComponent implements OnInit {
  public _host = environment.url;

  public contentID: any;
  public content: any = {};
  conditionalForm: boolean = false;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private ngxNotificationMsgService: NgxNotificationMsgService,
    // private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private contService: ContentService) { }

  ngOnInit(): void {
    this.contentID = this._activateRouter.snapshot.params['slug'];

    if (this.contentID) {
      this.conditionalForm = true;
      this.spinner.show();
      this.contService.get(this.contentID).subscribe((res: any) => {
        if (res.success) {
          this.content = res.data;
        } else {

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
        });
    } else {
      this.conditionalForm = false;
    }
  }




}
