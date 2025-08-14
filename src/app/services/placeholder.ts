import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMeal } from '../interfaces/i-meal';

@Injectable({
  providedIn: 'root'
})
export class Placeholder {
 
  constructor(private httpCLient : HttpClient){}


  getPizzaData():Observable <any>
  {
    return this.httpCLient.get<IMeal>('https://forkify-api.herokuapp.com/api/search?q=pizza')
  }
}
