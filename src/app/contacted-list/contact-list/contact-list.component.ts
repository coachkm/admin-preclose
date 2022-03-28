import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { ContactListService } from '../contact-list.service';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.scss']
})
export class ContactListComponent implements OnInit {

  public contactData: Array<any> = [];
  public response: any;

  rows = [];
  columns = [];
  ColumnMode = ColumnMode;
  _subscriberData: any;
  isLoading: boolean = false;
  page = 1;
  filters: { page: number; search: string } = { page: 1, search: '' };

  constructor(
    // private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private contService: ContactListService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getContactList();
  }

  // edit(ID) {
  //   let route = '/content/edit/' + ID;
  //   this.router.navigate([route]);
  // }

  // view(ID) {
  //   let route = '/content/view/' + ID;
  //   this.router.navigate([route]);
  // }

  getContactList() {
    // this.isLoading = true;
    this.spinner.show();
    this._subscriberData = this.contService.getAllContacts(this.filters).subscribe((response) => {
      if (response.data.length == 0) {
        this.contactData = [];
        // this.isLoading = false;
        this.spinner.hide();
      } else {
        this.contactData = response.data.map(cat => {
          return {
            id: cat.id,
            title: cat.title,
            date: cat.updatedAt,
            status: cat.status,
            slug: cat.slug
          }
        });
        
        // this.isLoading = false;
        this.spinner.hide();
      }
    });
  }

  // changeStatus(data, ID) {
  //   let Status = '';
  //   let message = 'Do you want to activate this content ?';
  //   if (data == 'active') {
  //     Status = "deactive";
  //     message = 'Do you want to deactivate this content ?';
  //   } else {
  //     Status = "active";
  //   }


  //   if (confirm(message)) {
  //     this.spinner.show();
  //     this.contService.status(ID, 'contentmanagment', Status).subscribe((res: any) => {
  //       if (res.success) {
  //         this.response = res;
  //         // this.toastr.success(res.data.message);
  //         this.getContents();
  //       } else {
  //         this.ngxNotificationMsgService.open({
  //           status: NgxNotificationStatusMsg.FAILURE,
  //           header: '',
  //           messages: [res.error.message]
  //        });
  //         // this.toastr.error(res.error.message, 'Error');
  //       }
  //       this.spinner.hide();
  //     }, err => {
  //       this.spinner.hide();
  //       this.ngxNotificationMsgService.open({
  //         status: NgxNotificationStatusMsg.FAILURE,
  //         header: '',
  //         messages: [err]
  //      });
  //       // this.toastr.error('There are some errors, please try again after some time !', 'Error');
  //     });
  //   }
  // }

  setPage(e) {
    console.log(e);
    this.page = e.offset + 1;
    Object.assign(this.filters, { page: this.page });
    this.getContactList();
  }

  searchValue() {
    this.page = 1;
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getContactList();
  }

  clearValue() {
    this.page = 1;
    this.filters.search = '';
    Object.assign(this.filters, { page: this.page, search: this.filters.search });
    this.getContactList();
  }



}
