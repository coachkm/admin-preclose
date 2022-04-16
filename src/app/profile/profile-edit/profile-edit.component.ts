import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { BehaviorService } from 'src/app/shared/behavior.service';
import { environment } from 'src/environments/environment';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.component.html',
  styleUrls: ['./profile-edit.component.scss']
})
export class ProfileEditComponent implements OnInit {

  @ViewChild('myFileInput', { static: false }) myFileInput;
  @ViewChild('myInput', { static: false })
  myInputVariable: any;

  public _host = environment.url;
  public userID: any;
  public user: any = {};
  public response: any;
  conditionalForm: boolean = false;
  public userImage = '';

  public userForm: FormGroup;
  submitted = false;
  _userObservable: any;


  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private profileService: ProfileService,
    public _bs: BehaviorService,
    private formBuilder: FormBuilder,
    private modalService: NgbModal,
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.user = JSON.parse(localStorage.getItem('user'));
    if (this.user) {
      this.userID = this.user.id;
    }

    if (this.user) {
      this.conditionalForm = true;

      this.userForm.patchValue({
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        email: this.user.email,
        role: this.user.role,
        // mobileNo: this.user.mobileNo,
        image: this.user.image
      });
      this.userImage = this.user.image;
    } else {
      this.conditionalForm = false;
    }

  }

  createForm() {
    this.userForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      role: ['SA'],
      email: ['', [Validators.required, Validators.email]],
      // mobileNo: ['', [Validators.required, Validators.min(1000000000), Validators.max(999999999999), Validators.pattern]],
      image: ['']
    });
  }

  get f() { return this.userForm.controls; }


  onSubmit() {
    this.submitted = true;
    if (!this.userForm.invalid) {
      this.spinner.show();
      let data = this.userForm.value;
      // data['id'] = this.userID;
      this._userObservable = this.profileService.update(data, this.userID).subscribe(res => {
        let url;
        if (res.success) {
          this.user.firstName = this.userForm.value.firstName
          this.user.lastName = this.userForm.value.lastName
          // this.user.mobileNo = this.userForm.value.mobileNo
          this.user.image = this.userForm.value.image
          const storage = localStorage;
          storage.setItem('user', JSON.stringify(this.user));
          this._bs.setUserData(this.user);
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.SUCCESS,
            header: '',
            messages: ["Profile updated successfully."]
          });
          url = '/profile';
          this.router.navigate([url]);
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
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [error]
          });
          this.spinner.hide();
        });
    }
  }

  // uploadImage(imageResult: ImageResult) {
  //   let object = {
  //     data: imageResult.dataURL,
  //     type: 'users'
  //   }

  //   console.log(object)
  //   this.myInputVariable.nativeElement.value = "";
  //   this.spinner.show();
  //   this.profileService.uploadImage(object).subscribe((res: any) => {
  //     if (res.success) {
  //       this.userImage = res.data.imagePath;
  //       this.userForm.patchValue({ image: this.userImage })
  //     } else {
  //       window.scrollTo(0, 0);
  //      // this.toastr.error(res.error.message, 'Error');
  //     }
  //     this.spinner.hide();
  //   }, err => {
  //     this.spinner.hide();
  //     this.toastr.error('There are some errors, please try again after some time !', 'Error');
  //   });
  // }

  uploadImage(files) {
    let type: 'users'
    if (files[0].type == "image/jpg" || files[0].type == "image/jpeg" || files[0].type == "image/png") {
      // if(files.size > 10485760){
      //   this.toastr.error('Image size cannot exceed above 10 MB','',{
      //     positionClass: 'toast-bottom-right'
      //   });
      //   return;
      // }
      this.spinner.show();
      this.profileService.uploadImage(files[0], 'users').subscribe((res: any) => {
        if (res.success) {
          this.userImage = res.data.imagePath;
          this.userForm.patchValue({ image: this.userImage })
          this.myFileInput.nativeElement.value = '';
        } else {
          window.scrollTo(0, 0);
          this.ngxNotificationMsgService.open({
            status: NgxNotificationStatusMsg.FAILURE,
            header: '',
            messages: [res.error.message]
          });
        }
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [err]
          // 'Please Select Image Below 10Mb !'
        });
      });
    } else {
      this.ngxNotificationMsgService.open({
        status: NgxNotificationStatusMsg.FAILURE,
        header: '',
        messages: ['This file is not supportable!']
      });

    }
    // console.log(event);
    // let object = {
    //   // file: imageResult.dataURL,
    //   modelName: 'users'
    // }

    // console.log(object)
    // this.myInputVariable.nativeElement.value = "";
    // this.spinner.show();

  }

  removeImage() {
    let image = this.userImage.split('/');
    this.spinner.show();
    this.profileService.removeImage(image[2], 'users').subscribe((res: any) => {
      if (res.success) {
        this.userImage = '';
        this.userForm.patchValue({ image: this.userImage })
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.SUCCESS,
          header: '',
          messages: [res.message]
        });
      } else {
        window.scrollTo(0, 0);
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [res.error.message]
        });
        //// this.toastr.error(res.error.message, 'Error');
      }
      this.spinner.hide();
    }, err => {
      this.spinner.hide();
      this.ngxNotificationMsgService.open({
        status: NgxNotificationStatusMsg.FAILURE,
        header: '',
        messages: [err]
      });
      // this.toastr.error('There are some errors, please try again after some time !', 'Error');
    });
    // this.userForm.controls.image.setValue('');
    // this.userImage = '';
  }

  ngOnDestroy(): void {
    if (this._userObservable) {
      this._userObservable.unsubscribe();
    }
  }



}
