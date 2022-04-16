// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-view',
//   templateUrl: './view.component.html',
//   styleUrls: ['./view.component.css']
// })
// export class ViewComponent implements OnInit {

//   constructor() { }

//   ngOnInit() {
//   }

// }
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
// import { ToastrService } from 'ngx-toastr';
import { PlansService } from '../plans.service';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css']
})
export class ViewComponent implements OnInit {
  activePage: any;
  public planId: any;
  public plan: any = {};
  conditionalForm: boolean = false;

  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private planService: PlansService,
    private formBuilder: FormBuilder,
    private modalService: NgbModal) { }

  ngOnInit(): void {
    this.planId = this._activateRouter.snapshot.params['id'];
    this.activePage = this._activateRouter.snapshot.params['page'];

    if (this.planId) {
      this.conditionalForm = true;
      this.spinner.show();
      this.planService.get(this.planId).subscribe((res: any) => {
        if (res.success) {
          this.plan = res.data;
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


}


