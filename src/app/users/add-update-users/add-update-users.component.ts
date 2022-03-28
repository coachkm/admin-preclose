import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-add-update-users',
  templateUrl: './add-update-users.component.html',
  styleUrls: ['./add-update-users.component.scss']
})
export class AddUpdateUsersComponent implements OnInit {

  public Form: FormGroup;
  submitted = false;
  _roleObservable: any;
  user: any;
  token: any;
  ID: any;
  userRole: any;
  fileToUpload: any;
  dImg = '/assets/img/placeholder.jpg';
  imageBase: any;
  isEdit = false;
  private _formObservable: any;
  memberId: any;
  mobile:any
  headerTitle: string;
  submitTitle: string;
  separateDialCode = false;
  rolesData: any[];
  totalItems: any;

  

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private spinner: NgxSpinnerService,
    private userService: UsersService,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private _activateRouter: ActivatedRoute
  ) { this.createForm(); }

  ngOnInit() {

   

    this.memberId = this._activateRouter.snapshot.params['id'];

    this.getRoles();

    if (this.memberId) {
      this.Form.controls['email'].disable();
      this.headerTitle = 'Edit User';
      this.submitTitle = 'Update'
      this.spinner.show();
      this.userService.getUser(this.memberId).subscribe((res: any) => {
        if (res.success) {
          this.Form.controls['role'].disable();

          this.Form.patchValue({
            firstName: res.data.firstName,
            lastName: res.data.lastName,
            role: res.data.role,
            email: res.data.email,
            // mobileNo: res.data.mobileNo,
            // area: res.data.area,
            // state: res.data.state,
            // country: res.data.country,
            // postcode: res.data.postcode,
            // address: res.data.address,
            
          });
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
        });
    } else {
      this.Form.controls['email'].enable();
      this.headerTitle = 'Add User';
      this.submitTitle = 'Add'
    }

  }

  // changePreferredCountries() {
  //   this.preferredCountries = [CountryISO.India, CountryISO.Canada];
  // }


  createForm() {
    this.Form = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.pattern(/^((?!\s{2,}).)*$/)]],
      lastName: ['', [Validators.required, Validators.pattern(/^((?!\s{2,}).)*$/)]],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-zA-Z0-9._%. +-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}.$")]],
      role: ['', Validators.required],
      // mobileNo: ['', [Validators.required, Validators.min(1000000000), Validators.max(999999999999)]],
    });
  }
  get f() { return this.Form.controls; }

  onSubmit() {

    // this.mobile = this.Form.get('mobileNo').value.number

    
    this.submitted = true;
    if (!this.Form.invalid) {
      this.spinner.show();
      if (this.memberId) {
        let data = this.Form.value;
        // data['id'] = this.memberId;

        // let data = {
        //   id: this.memberId,
        //   firstName: this.Form.value.firstName,
        //   lastName: this.Form.value.lastName,
        //   email: this.Form.value.email,
        //   role: this.Form.value.role
        // }
        this._formObservable = this.userService.update(this.Form.value,this.memberId).subscribe(res => {
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: [res.message]
            });
            this.router.navigate(['/users']);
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
      } else {

        // let data = {
        //   // id: this.memberId,
        //   firstName: this.Form.value.firstName,
        //   lastName: this.Form.value.lastName,
        //   email: this.Form.value.email,       
        //   role: this.Form.value.role
        // }
        this._formObservable = this.userService.add(this.Form.value).subscribe(res => {
          if (res.success) {

            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: [res.message]
            });
            this.router.navigate(['/users']);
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

    }
  }

  getRoles() {
    this.spinner.show();
   
  this.userService.getAllRoles().subscribe((response) => {
      if (response.data.length == 0) {
        this.rolesData = [];
        this.totalItems = response.total
      } else {
        this.totalItems = response.total
        this.rolesData = response.data.map(cat => {
          return {
            id: cat._id,
            role: cat.role,          
            deletedBy: cat.deletedBy,
            createdAt: cat.createdAt,
            deletedAt: cat.deletedAt
          }
        });
      } 
     
      
      this.spinner.hide();
    });
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    if (this._formObservable) {
      this._formObservable.unsubscribe();
    }
  }


}
