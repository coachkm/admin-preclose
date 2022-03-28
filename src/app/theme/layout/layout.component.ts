import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  tooglebutton:any;
  constructor() { }

  ngOnInit() {
  }

  layout(key) {
    this.tooglebutton = key;
  }

}
