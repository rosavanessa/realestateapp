import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ClistingComponent } from '../clisting/clisting.component';


@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ClistingComponent],
  templateUrl: './signup-page.component.html',
  styleUrl: './signup-page.component.css'
})
export class SignupPageComponent {

}
