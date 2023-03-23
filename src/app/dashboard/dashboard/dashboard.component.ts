import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgxSpinner } from 'ngx-spinner/lib/ngx-spinner.enum';
import { UsersService } from 'src/app/users/users.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
filter={isDeleted:false}
isLoading: boolean = false;
totaluser:any
totalplans:any
  constructor(
    private userservice:UsersService,
    private spinner:NgxSpinnerService
    
  ) { 
 
    this.spinner.show()
    setTimeout(() => {
      this.getUserList()
      this.getPlanList()
      this.spinner.hide()
 
    }, 2000);
  }

  ngOnInit(): void {
  
    
  }

getUserList(){
 this. isLoading=true
  this.spinner.show()
this.userservice.getAllUsers(this.filter).subscribe((res:any)=>{
  this.totaluser=res.total
  this. isLoading=false
  this.spinner.hide()
})
this. isLoading=false
this.spinner.hide()
}
getPlanList(){
  this. isLoading=true
   this.spinner.show()
 this.userservice.getallapi('plans',this.filter).subscribe((res:any)=>{
   this.totalplans=res.total
   this. isLoading=false
   this.spinner.hide()
 })
 this. isLoading=false
 this.spinner.hide()
 }

}
