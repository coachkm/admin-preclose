import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

const routes: Routes = [
	{
		path: '',
		redirectTo: 'auth',
		pathMatch: 'full',
	},
	{
		path: 'auth',
		loadChildren: () => import('../auth/auth.module').then((m) => m.AuthModule),

	},
	{

		path: '',
		component: LayoutComponent,
		// canActivate: [AuthGuard],
		children: [


			{
				path: 'dashboard',
				loadChildren: () => import('../dashboard/dashboard.module').then((m) => m.DashboardModule),

			},
			{
				path: 'users',
				loadChildren: () => import('../users/users.module').then((m) => m.UsersModule),

			},

			{
				path: 'category',
				loadChildren: () => import('../category/category.module').then((m) => m.CategoryModule),

			},

			{
				path: 'contacttype',
				loadChildren: () => import('../contacttype/contacttype.module').then((m) => m.ContacttypeModule),

			},

			{
				path: 'intake-question',
				loadChildren: () => import('../intake-ouestion/intake-ouestion.module').then((m) => m.IntakeOuestionModule),

			},

			{
				path: 'roles',
				loadChildren: () => import('../roles/roles.module').then((m) => m.RolesModule),


			},
			{
				path: 'faq',
				loadChildren: () => import('../faq/faq.module').then((m) => m.FaqModule),

			},



			{
				path: 'content',
				loadChildren: () => import('../content/content.module').then((m) => m.ContentModule),
				// loadChildren: () => ContentModule,

			},



			{
				path: 'profile',
				loadChildren: () => import('../profile/profile.module').then((m) => m.ProfileModule),

			},

			{
				path: 'contact-list',
				loadChildren: () => import('../contacted-list/contacted-list.module').then((m) => m.ContactedListModule),

			},
			{
				path: 'plans',
				loadChildren: () => import('../plans/plans.module').then((m) => m.PlansModule),

			},

			{
				path: 'owner',
				loadChildren: () => import('../owner/owner.module').then((m) => m.OwnerModule),

			},

			// {
			// 	path: 'faq',
			// 	loadChildren: '../faq/faq.module#FaqModule'
			// 	// loadChildren: () => FaqModule,
			// },

			// {
			// 	path: 'plans',
			// 	loadChildren: '../plans/plans.module#PlansModule'
			// 	// loadChildren: () => PlansModule,
			// },
		]
	}
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class ThemeRoutingModule { }
