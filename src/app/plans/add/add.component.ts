import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { PlansService } from '../plans.service';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
const nonWhitespaceRegExp: RegExp = new RegExp("\\S");
@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  pageNo: any;
  public planId: any;
  public response: any;
  conditionalForm: boolean = false;

  public planForm: FormGroup;
  submitted = false;
  _userObservable: any;
  // public features: any = {
  //   "Complete Transaction Managment": false,
  //   "Unlimted Team Member": false,
  //   "Unlimted Intake Workflows": false,
  //   "Unlimted Transaction Templates": false,
  //   "Integrated email": false,
  //   "Dotloop Integration": false,
  //   "White-label branding": false,
  //   "Decision pages": false,
  //   "Ultimate consumer experience": false
  // 

  public features: any = [
    { "title": "Intake Workflows", value: "", unlimted: false, type: "dropdown" },
    { "title": "Closing Plan Templates", value: "", unlimted: false, type: "dropdown" },
    { "title": "Email Integration Seats", value: "", unlimted: false, type: "dropdown" },
    { "title": "Transactions", value: "", unlimted: false, type: "dropdown" },
    { "title": "User Seats", value: "", unlimted: false, type: "dropdown" },
    { "title": "Email Templates", value: "", unlimted: false, type: "dropdown" },
    { "title": "Plan Templates", value: "", unlimted: false, type: "dropdown" },
    { "title": "Decision Pages", value: "", unlimted: false, type: "dropdown" },
    { "title": "Signature Client Experience", value: false, type: "boolean" },
    { "title": "Dotloop, Skyslope Integration", value: false, type: "boolean" },
    { "title": "Manage Diffrent Client Accounts", value: false, type: "boolean" },
    { "title": "Branded Client Experience", value: false, type: "boolean" },
    { "title": "Custopm Integration", value: false, type: "boolean" },
    { "title": "Custom Traning", value: false, type: "boolean" },
  ]

  checkValue: any = [
    { value: "unlimted", ischecked: "false" },

  ]
  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private planService: PlansService,
    private formBuilder: FormBuilder,
    private modalService: NgbModal,
  ) {
    this.createForm();
  }

  ngOnInit(): void {

    this.planId = this._activateRouter.snapshot.params['id'];
    this.pageNo = this._activateRouter.snapshot.params['page'];

    if (this.planId) {
      this.conditionalForm = true;
      this.planForm.get('price').disable()
      this.spinner.show();
      this.planService.get(this.planId).subscribe((res: any) => {
        if (res.success) {
          this.planForm.patchValue({
            name: res.data.name,
            price: res.data.price,
            emailtemplates: res.data.emailtemplates
          });

          this.features = res.data.features
        } else {
          // this.toastr.error(res.error.message, 'Error');
        }
        this.spinner.hide();
      },
        error => {
          this.spinner.hide();
          // this.toastr.error(error, 'Error');
        });
    } else {
      this.conditionalForm = false;
    }

  }


  createForm() {
    this.planForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.pattern(nonWhitespaceRegExp)]],
      price: ['', [Validators.required,Validators.min(1)]],
      features: [''],

    });
    this.planForm.patchValue({
      planType: "free",
      price: 1
    })
  }

  get f() { return this.planForm.controls; }

  onSubmit() {
    this.submitted = true;
    if (!this.planForm.invalid) {
      this.spinner.show();
      let data = this.planForm.value;
      if (this.planId) {
        data['id'] = this.planId
      }


      if (this.conditionalForm) {
        data.features = this.features
        this._userObservable = this.planService.update(data).subscribe(res => {
          let url;
          if (res.success) {
            url = '/plans/plans/' + this.pageNo;
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Plan updated successfully!']
            })
            this.router.navigate([url]);
          } else {

          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();
            console.log(error)
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error.message]
            });
          });

      } else {

        let data = this.planForm.value
        data.features = this.features

        this._userObservable = this.planService.add(this.planForm.value).subscribe(res => {
          let url;
          if (res.success) {
            url = '/plans';
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Plan added successfully!']
            })
            this.router.navigate([url]);
          } else {
            // this.toastr.error(res.error.message, 'Error');
          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();
            console.log(error)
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
  objectKeys(obj) {
    return Object.keys(obj);
  }
  validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  ngOnDestroy(): void {
    if (this._userObservable) {
      this._userObservable.unsubscribe();
    }
  }




}



