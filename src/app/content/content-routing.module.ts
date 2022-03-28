import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContentListComponent } from './content-list/content-list.component';
import { EditcontentComponent } from './editcontent/editcontent.component';
import { ViewcontentComponent } from './viewcontent/viewcontent.component';

const routes: Routes = [
  {
    path: '',
    children: [
     {
        path: '',
        component: ContentListComponent
      },
      {
        path: 'list',
        component: ContentListComponent
      },
      {
        path: 'view/:slug',
        component: ViewcontentComponent
      },
      {
        path: 'edit/:slug',
        component: EditcontentComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContentRoutingModule { }
