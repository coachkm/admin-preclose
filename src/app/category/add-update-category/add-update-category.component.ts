import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { CategoryService } from '../category.service';

@Component({
  selector: 'app-add-update-category',
  templateUrl: './add-update-category.component.html',
  styleUrls: ['./add-update-category.component.scss']
})
export class AddUpdateCategoryComponent implements OnInit {
  @ViewChild('myFileInput',{static: false}) myFileInput;
  pageNo: any;
  @ViewChild('myInput', { static: false })
  myInputVariable: any;
  fileToUpload: File = null;
  public _host = environment.url;
  public categoryID: any;
  public types: any = [];
  public catImage = '';
  public response: any;
  conditionalForm: boolean = false;
  showParentCatType: boolean = true;
  public ParentCategory = true;
  public SubParentCategory = true;

  public categoryForm: FormGroup;
  submitted = false;
  _categoryObservable: any;

  public parentCats: any = [];
  // public subParentCats: any = [];
  // selectedSubParentcategory = '';


  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private catService: CategoryService,
    private formBuilder: FormBuilder
  ) {
    this.pageNo = this._activateRouter.snapshot.params['page'];
    this.createForm();
  }

  ngOnInit(): void {
    // this.getCatTypes();
    this.getParentCats();

    this.categoryID = this._activateRouter.snapshot.params['id'];

    if (this.categoryID) {
      this.conditionalForm = true;
      this.spinner.show();
      this.catService.getCat(this.categoryID).subscribe((res: any) => {

        if (res.success) {
          this.categoryForm.patchValue({
            name: res.data.name,
            parentCategory: res.data?.parentCategory?.id,
            image: res.data.image,
          });
          this.catImage = res.data.image

          // if (res.data && res.data.type && res.data.type.id) {
          //   this.showParentCatType = true;
          //   this.categoryForm.controls.type.setValue(res.data.type.id);
          // }

          // if (res.data && res.data.parent_id && res.data.parent_id.id) {
          //   this.showParentCatType = false;
          //   this.categoryForm.controls.parent_id.setValue(res.data.parent_id.id);
          // }

          // if (res.data && res.data.parent_id && res.data.parent_id.id) {
          //   this.getSubParent(res.data.parent_id.id)

          //   if (res.category && res.category.sub_parent_id && res.category.sub_parent_id.id) {
          //     this.selectedSubParentcategory = res.category.sub_parent_id.id;
          //     this.categoryForm.controls.sub_parent_id.setValue(this.selectedSubParentcategory);
          //   }
          // }
          this.catImage = res.data.image;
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
      this.conditionalForm = false;
    }

  }

  createForm() {
    this.categoryForm = this.formBuilder.group({
      name: ['', Validators.required],
      // type: ['', Validators.required],
      image: [''],
      parentCategory: [null]
    });
  }

  get f() { return this.categoryForm.controls; }


  // getCatTypes() {
  //   let data = new HttpParams().set('status','active').set('isDeleted','false')
  //   this.catService.getTypes(data).subscribe(res => {
  //     if (res.success) {
  //       this.types = res.data;
  //     } else {
  //       this.toastr.error(res.message);
  //     }
  //   },
  //     error => {
  //       // this.toastr.error(error);
  //     }
  //   )
  // }

  getParentCats() {
    this.catService.getAllMajorCategories().subscribe(res => {
      if (res.success) {
        this.parentCats = res.data;
      } else {
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [res.message]
       });
      }
    },
      error => {
        // this.toastr.error(error);
      }
    )
  }

  // getSubParent(ID) {
  //   if (ID) {
  //     this.showParentCatType = false;
  //     this.categoryForm.controls.type.setValue('');

  //     this.catService.getAllSubCategoriesOfMainCat(ID).subscribe(res => {
  //       if (res.success) {
  //         this.subParentCats = res.data.category;
  //       } else {
  //         this.toastr.error(res.message);
  //       }
  //     },
  //       error => {
  //         // this.toastr.error(error);
  //       })
  //   } else {
  //     this.subParentCats = [];
  //     this.showParentCatType = true;
  //   }
  // }

  onSubmit() {
    this.submitted = true;
    // if (this.categoryForm.value.parent_id == '' && this.categoryForm.value.type == '') {
    //   this.ngxNotificationMsgService.open({
    //     status: NgxNotificationStatusMsg.FAILURE,
    //     header: '',
    //     messages: ['Please select category type']
    //  })
    //   return;
    // }


    if (!this.categoryForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        let data = this.categoryForm.value
        if(data.parentCategory == ""){
          data.parentCategory = null
        }
        this._categoryObservable = this.catService.update(data, this.categoryID).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Category Updated Successfully!']
            })
            url = '/category/category/' + this.pageNo;
            this.router.navigate([url]);
          } else {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [res.error.message]
            })
          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error]
            })
            // this.toastr.error(error, 'Error');
          });

      } else {
        this._categoryObservable = this.catService.add(this.categoryForm.value).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Category Saved Successfully!']
            })
            url = '/category';
            this.router.navigate([url]);
          } else {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [res.error.message]
            })
          }
          this.spinner.hide();
        },
          error => {
            this.spinner.hide();
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.FAILURE,
              header: '',
              messages: [error]
            })
            // this.toastr.error(error, 'Error');
          });
      }
    }
  }


  uploadImage(files: FileList) {
    this.fileToUpload = files.item(0)
    let type = 'category'
    // let object = {
    //   data: files.item(0),
    //   type: 'category'
    // }
    // this.myInputVariable.nativeElement.value = "";
    this.spinner.show();
    this.catService.uploadImage(this.fileToUpload, type).subscribe((res: any) => {
      if (res.success) {
        this.catImage = res.data.imagePath;
        this.categoryForm.controls.image.setValue(this.catImage);
        this.myFileInput.nativeElement.value = '';
      } else {
        window.scrollTo(0, 0);
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [res.error.message]
        })
      }
      this.spinner.hide();
    }, err => {
      this.spinner.hide();
      this.ngxNotificationMsgService.open({
        status: NgxNotificationStatusMsg.FAILURE,
        header: '',
        messages: [err]
      })
      // this.toastr.error('There are some errors, please try again after some time !', 'Error');
    });
  }

  removeImage() {
    let image = this.catImage.split('/');
    this.spinner.show();
    this.catService.removeImage({ "name": image[2], "model": "category" }).subscribe(res => {
      if (res.success) {
        this.categoryForm.controls.image.setValue('');
        this.catImage = '';
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.SUCCESS,
          header: '',
          messages: ['Image Deleted Successfully!']
        })
      } else {
        this.ngxNotificationMsgService.open({
          status: NgxNotificationStatusMsg.FAILURE,
          header: '',
          messages: [res.message]
        })
      }
      this.spinner.hide();
      return true;
    }, err => {
      this.spinner.hide();
      this.ngxNotificationMsgService.open({
        status: NgxNotificationStatusMsg.FAILURE,
        header: '',
        messages: [err.statusText]
      })
      return false;
    });
  }

  ngOnDestroy(): void {
    if (this._categoryObservable) {
      this._categoryObservable.unsubscribe();
    }
  }

  filterChanged(id) {
    var value = this.types.find(x => x.id == id);
    if (value.name == "Blog") {
      this.ParentCategory = false;
      this.SubParentCategory = false;
    }
    else {
      this.ParentCategory = true;
      this.SubParentCategory = true;
    }
  }


}
