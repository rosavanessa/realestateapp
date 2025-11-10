import { Routes } from '@angular/router';
import path from 'path';
import { HomepageComponent } from './homepage/homepage.component';
import { SignupPageComponent } from './signup-page/signup-page.component';
import { ClistingComponent } from './clisting/clisting.component';
import { FakerserviceService } from './fakerservice.service';
import { HttpClient } from '@angular/common/http';
export const routes: Routes = [

    {
        path:'',
        component: HomepageComponent
    },

    {
        path:'signup',
        component:SignupPageComponent
    },

    {
        path: 'clisting',
        component: ClistingComponent
    }
];

