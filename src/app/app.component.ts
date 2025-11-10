import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomepageComponent } from './homepage/homepage.component';
import { SignupPageComponent } from './signup-page/signup-page.component';
import { ClistingComponent } from './clisting/clisting.component';
import { HttpClient, HttpClientModule, } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HomepageComponent,SignupPageComponent, ClistingComponent,],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'real-estate-app';
}
