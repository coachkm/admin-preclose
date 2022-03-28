import { Component, Input, OnInit } from '@angular/core';
import { BehaviorService } from 'src/app/shared/behavior.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  public _host = environment.url;
  updateData: any;
  public userID: any;
  public user: any = {};
  @Input() tooglebutton: any;

  tab=0;

  constructor(

    public _bs: BehaviorService
  ) { }

  ngOnInit() {
    

    this._bs.getUserData().subscribe((res: any) => {
      console.log(res);
      if(Object.keys(res).length === 0){
        this.user = JSON.parse(localStorage.getItem('user'));
    if (this.user) {
      this.userID = this.user.id;
      // this.updateData = this.user;
    }
        console.log('empty');
      }else{
        this.user = res;
      }
     
      console.log('this.updateData',this.updateData)
      if (res.firstName)
        localStorage.setItem("user", JSON.stringify(this.user));
    });
  }

  tabClick(p){
    if(p == this.tab){
      this.tab = 0
    }
    else{
      this.tab = p
    }
  }
}
