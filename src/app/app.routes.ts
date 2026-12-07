import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { ProfileComponent } from './profile/profile.component';
import { OldMessagesComponent } from './old-messages/old-messages.component';
import { AddMessageComponent } from './add-message/add-message.component';
import { ImagesComponent } from './images/images.component';

export const routes: Routes = [
    { path: '', component: HomePageComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'old-messages', component: OldMessagesComponent },
    { path: 'create-message', component: AddMessageComponent },
    { path: 'images', component: ImagesComponent }
];
