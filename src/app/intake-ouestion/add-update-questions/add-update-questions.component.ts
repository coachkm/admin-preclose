import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxNotificationMsgService, NgxNotificationStatusMsg } from 'ngx-notification-msg';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { QuestionService } from '../question.service';

@Component({
  selector: 'app-add-update-questions',
  templateUrl: './add-update-questions.component.html',
  styleUrls: ['./add-update-questions.component.scss']
})
export class AddUpdateQuestionsComponent implements OnInit {

  @ViewChild('myFileInput', { static: false }) myFileInput;
  pageNo: any;
  @ViewChild('myInput', { static: false })

  fileToUpload: File = null;
  public _host = environment.url;
  public questionID: any;
  public subCategories: any = [];
  public contactType: any = [];
  public pollImage = '';
  conditionalForm: boolean = false;
  public ParentCategory = true;
  public SubParentCategory = true;

  public intakeQuestionForm: FormGroup;
  submitted = false;
  _pollObservable: any;


  questions: any
  options: any = []
  optionLength = 0;
  phaseArray: any = []
  pattrenData: any;
  constructor(
    private router: Router,
    private _activateRouter: ActivatedRoute,
    private readonly ngxNotificationMsgService: NgxNotificationMsgService,
    private spinner: NgxSpinnerService,
    private questionService: QuestionService,
    private formBuilder: FormBuilder
  ) {
    this.pageNo = this._activateRouter.snapshot.params['page'];
    this.createForm();
    this.addMorePhase()
  }



  addOption(pi) {
    let id = new Date().getTime()
    this.phaseArray[pi].options.push({
      name: '', id: id, count: 0
    })
  }

  addMorePhase() {
    let id = new Date().getTime()
    this.phaseArray.push({
     
      options: [{ name: '', id: id}]
    })
  }

  removeOption(index, item) {

    console.log(index, item);
    let arr = this.phaseArray[item].options.filter((item, i) => i != index)
    this.phaseArray[item].options = arr;

  }

  ngOnInit(): void {
    this.getPatterns();
    this.getContactTypes();
    this.questionID = this._activateRouter.snapshot.params['id'];
    if (this.questionID) {
      this.conditionalForm = true;
      this.spinner.show();
      this.questionService.getIntakeQuestion(this.questionID).subscribe((res: any) => {

        if (res.success) {
          this.intakeQuestionForm.patchValue({
            question: res.data.question,
            pattern: res.data.pattern,
            document: res.data.document,
            contactType: res.data.contactType.id,
            questions: res.data.questions,
          
          });
         
          this.options = res.data.options
          this.phaseArray = [{options:this.options}]
       
        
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
    this.intakeQuestionForm = this.formBuilder.group({
      question:['', Validators.required],
      pattern: ['', Validators.required],
      document: [false, Validators.required],
      contactType: ['', Validators.required],
      questions: [this.phaseArray],
      // category: ['', Validators.required],
      // sub_category: ['', Validators.required],
      // image: [''],
    });
  }



  get f() { return this.intakeQuestionForm.controls; }

  getPatterns() {
    this.questionService.getPattrensDropdown().subscribe(res => {
      if (res.success) {
        this.pattrenData = res.data;
      } else {

      }
    },
      error => {

      }
    )
  }



  getContactTypes() {
    this.questionService.getContactTypesDropdown().subscribe(res => {
      if (res.success) {
        this.contactType = res.data;
      } else {

      }
    },
      error => {

      }
    )
  }




  onSubmit() {
    this.submitted = true;

    console.log(this.intakeQuestionForm);

    if (!this.intakeQuestionForm.invalid) {
      console.log('ggd');

      this.spinner.show();

      if (this.conditionalForm) {
        let data: any = this.intakeQuestionForm.value
        data.options = this.options
        data.questions = this.phaseArray
        console.log(this.questionID,"this.questionID")
        this._pollObservable = this.questionService.update(this.intakeQuestionForm.value, this.questionID).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Intake Question Updated Successfully!']
            })
            url = '/intake-question/intake-question/' + this.pageNo;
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

          });

      } else {
        // if (this.options.length < 2) {
        //   this.ngxNotificationMsgService.open({
        //     status: NgxNotificationStatusMsg.FAILURE,
        //     header: '',
        //     messages: ['Please add atleast 2 options']
        //   })
        //   this.spinner.hide();
        //   return
        // }
        // let data: any = this.intakeQuestionForm.value
        // data.options = this.options
        this._pollObservable = this.questionService.add(this.intakeQuestionForm.value).subscribe(res => {
          let url;
          if (res.success) {
            this.ngxNotificationMsgService.open({
              status: NgxNotificationStatusMsg.SUCCESS,
              header: '',
              messages: ['Question Saved Successfully!']
            })
            url = '/intake-question';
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
    let type = 'poll'
    this.spinner.show();
    this.questionService.uploadImage(this.fileToUpload, type).subscribe((res: any) => {
      if (res.success) {
        this.pollImage = res.data.imagePath;
        this.intakeQuestionForm.controls.image.setValue(this.pollImage);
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

    });
  }

  removeImage() {
    let image = this.pollImage.split('/');
    this.spinner.show();
    this.questionService.removeImage({ "name": image[2], "model": "poll" }).subscribe(res => {
      if (res.success) {
        this.intakeQuestionForm.controls.image.setValue('');
        this.pollImage = '';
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
    if (this._pollObservable) {
      this._pollObservable.unsubscribe();
    }
  }

  filterChanged(id) {
    console.log(id);

    var value = this.contactType.find(x => x.id == id);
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
