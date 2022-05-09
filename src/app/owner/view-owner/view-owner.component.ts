import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ContactTypeSevice } from 'src/app/contacttype/contacttype.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-view-owner',
  templateUrl: './view-owner.component.html',
  styleUrls: ['./view-owner.component.scss']
})
export class ViewOwnerComponent implements OnInit {
  activePage:any;
  ownerId: any;
  ownerData:any={};
  public _host = environment.url;
  constructor(
    private _contactTypeService: ContactTypeSevice,
    private spinner: NgxSpinnerService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private _activateRouter: ActivatedRoute
  ) { }

  ngOnInit() {
    this.ownerId = this._activateRouter.snapshot.params['id'];
    this.activePage = this._activateRouter.snapshot.params['page']; 
    this.ownerDetail();
  }

  ownerDetail(){
    this.spinner.show();
    this._contactTypeService.getOwner(this.ownerId).subscribe((res: any) => {
      if (res.success) {
      this.ownerData = res.data;
        
      } else {
   
      }
      this.spinner.hide();
    },
      error => {
        this.spinner.hide();
  
      
      });
  }
}
