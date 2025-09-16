import { Routes } from '@angular/router';
import {LoginPageComponent} from './pages/login-page/login-page.component';
import {SearchPageComponent} from './pages/search-page/search-page.component';
import {ProfilePageComponent} from './pages/profile-page/profile-page.component';
import {LayoutComponent} from './common-ui/layout/layout.component';
import { CreateUserPageComponent } from './pages/create-user-page/create-user-page.component';

export const routes: Routes = [
  {
    path: '', component: LayoutComponent, children:[
      {path: '', component: ProfilePageComponent},
      {path: 'profile', component: SearchPageComponent},
      {path: 'addUser', component: CreateUserPageComponent}

      ]
  },
  {path: 'login', component: LoginPageComponent},

];
