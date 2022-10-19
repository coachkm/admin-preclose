import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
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

  DetailShow=false
  questions: any
  options: any = []
  optionLength = 0;
  phaseArray: any = []
  questionarray:any=[]
  addMoreOptionArray=[]
  questionss:any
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
  }



  addOption() {
   
    let id = new Date().getTime()
    this.phaseArray.push({
      name: '',
     id: id,
     
    })
    
  }
  addquestion(i){
    let id = new Date().getTime()
    let body={
      id:id,
      question: '',
      options: [],
    }
    if(this.phaseArray[i].questions){
      this.phaseArray[i].questions.push(body)
    }else{
      this.phaseArray[i].questions=[body]
    }
    
  }

  addmoreoptions(oi,qi){
    let id = new Date().getTime()
    let body={
      id:id,
      name: ''
    }
    if(this.phaseArray[oi].questions[qi].options){
      this.phaseArray[oi].questions[qi].options.push(body)
    }else{
      this.phaseArray[oi].questions[qi].options=[body]
    }
  }
  removeMoreOptionArray(oi,qi,k){
    let list=this.phaseArray[oi].questions[qi].options
    let ext=list.filter((itm,i)=>i!=k)
    this.phaseArray[oi].questions[qi].options=ext
  }


  removequestions(oi,qi) {
    let list=this.phaseArray[oi].questions
    let ext=list.filter((itm,i)=>i!=qi)
    this.phaseArray[oi].questions=ext
    console.log("list",list)
    console.log("ext",ext)
  }

  removeOption(index) {
    console.log(index,"this is the indexsd")
    let arr = this.phaseArray.filter((item, i) => i != index)
    this.phaseArray = arr;
  }

  detailShowtrue(event:any){
    if(event=='detail'){
    this.DetailShow=true}
    else{
      this.DetailShow=false
    }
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
            type: res.data.type,
            text: res.data.text

          });

          if (res.data.options && res.data.options.length > 0) {
            this.phaseArray = res.data.options
          }
          if (res.data.options && res.data.options.length > 0) {
            this.questionarray = res.data.options
          }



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
      question: ['', Validators.required],
      pattern: ['', Validators.required],
      contactType: ['', Validators.required],
      type: ['', Validators.required],
      text: [''],
      questions:this.formBuilder.array([])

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
    if (!this.intakeQuestionForm.invalid) {
      this.spinner.show();

      if (this.conditionalForm) {
        let data: any = this.intakeQuestionForm.value
        if (this.phaseArray && this.phaseArray.length > 0) {
          data.options = this.phaseArray
        }
        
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

        let data: any = this.intakeQuestionForm.value
        if (this.phaseArray && this.phaseArray.length > 0) {
          data.options = this.phaseArray
        }


        this._pollObservable = this.questionService.add(data).subscribe(res => {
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


addmore() {

    const val = this.formBuilder.group({
      question: [''],
      pattern: [''],
      contactType: [''],
      type: [''],
    });

    const form = this.intakeQuestionForm.get('questions') as FormArray
    form.push(val);
    // this.appService.get('phase1',).subscribe((result:any)=>{
    //   console.log(result)
    // })
  }
  trackByFn(index: any, item: any) {
    return index;
  }

}
