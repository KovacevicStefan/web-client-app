import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { ProfileComponent } from './profile/profile.component';
import { OldMessagesComponent } from './old-messages/old-messages.component';

export const routes: Routes = [
    { path: '', component: HomePageComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'old-messages', component: OldMessagesComponent }
];
