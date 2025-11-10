import { Component, OnInit } from '@angular/core';
import { SignupPageComponent } from '../signup-page/signup-page.component';
import { RouterLink, RouterModule } from '@angular/router';
import { FakerserviceService } from '../fakerservice.service';


@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [SignupPageComponent, RouterLink, RouterModule,],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent implements OnInit {
  listings: any[] = [];

  constructor(private FakerserviceService: FakerserviceService) {}

  ngOnInit(): void {
      this.FakerserviceService.getListings().subscribe((data) =>{
        this.listings = data;
      })
  }
}
