import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { ContactTypeSevice } from '../contacttype.service';

@Component({
  selector: 'app-view-contacttype',
  templateUrl: './view-contacttype.component.html',
  styleUrls: ['./view-contacttype.component.scss']
})
export class ViewContacttypeComponent implements OnInit {
  activePage:any;
  contactTypeID: any;
  contactTypData:any={};
  public _host = environment.url;
  constructor(
    private _contactTypeService: ContactTypeSevice,
    private spinner: NgxSpinnerService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private _activateRouter: ActivatedRoute
  ) { }

  ngOnInit() {
    this.contactTypeID = this._activateRouter.snapshot.params['id'];
    this.activePage = this._activateRouter.snapshot.params['page']; 
    this.contactTypDetail();
  }

  contactTypDetail(){
    this.spinner.show();
    this._contactTypeService.get(this.contactTypeID).subscribe((res: any) => {
      if (res.success) {
      this.contactTypData = res.data;
        
      } else {
   
      }
      this.spinner.hide();
    },
      error => {
        this.spinner.hide();
  
      
      });
  }


}
