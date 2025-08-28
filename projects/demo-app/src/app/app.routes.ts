import { Routes } from '@angular/router';
import { App } from './app';
import { ProfilePageComponent } from './profile/profile-page/profile-page.component';
import { HomePageComponent } from './home/home-page/home-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'profile', component: ProfilePageComponent },
];
