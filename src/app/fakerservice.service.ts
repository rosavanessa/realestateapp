import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


interface Listing{
  location: {
    city: string;

  };

  rooms: number;
  price: number;
}


@Injectable({
  providedIn: 'root'
})
export class FakerserviceService {

  private apiUrl = 'http:localhost:5000/listings';
  http : any;


  constructor(private httpClient:HttpClient) { }

  getListings():Observable<Listing[]>{
   return this.httpClient.get<Listing[]>(this.apiUrl);
  }
}
