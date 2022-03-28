import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { CategoryService } from '../category.service';

@Component({
  selector: 'app-view-category',
  templateUrl: './view-category.component.html',
  styleUrls: ['./view-category.component.scss']
})
export class ViewCategoryComponent implements OnInit {
  activePage:any;
  categoryId: any;
  categoryData:any={};
  public _host = environment.url;
  constructor(
    private categoryService: CategoryService,
    private spinner: NgxSpinnerService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private _activateRouter: ActivatedRoute
  ) { }

  ngOnInit() {
    this.categoryId = this._activateRouter.snapshot.params['id'];
    this.activePage = this._activateRouter.snapshot.params['page']; 
    this.catDetail();
  }

  catDetail(){
    this.spinner.show();
    this.categoryService.get(this.categoryId).subscribe((res: any) => {
      if (res.success) {
      this.categoryData = res.data;
        
      } else {
      //   this.ngxNotificationMsgService.open({
      //     status: NgxNotificationStatusMsg.FAILURE,
      //     header: '',
      //     messages: [res.error.message]
      //  });
      }
      this.spinner.hide();
    },
      error => {
        this.spinner.hide();
  
      //   this.ngxNotificationMsgService.open({
      //     status: NgxNotificationStatusMsg.FAILURE,
      //     header: '',
      //     messages: [error]
      //  });
      });
  }


}
