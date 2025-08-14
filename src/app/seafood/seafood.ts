import { Placeholder } from './../services/placeholder';
import { Component } from '@angular/core';
import { IMeal } from '../interfaces/i-meal';
import { error } from 'console';

@Component({
  selector: 'app-seafood',
  imports: [],
  templateUrl: './seafood.html',
  styleUrl: './seafood.css'
})
export class Seafood {
    pizza:any[] = [] 

    constructor(private placeholder : Placeholder){}
    
    ngOnInit():void
    {
        this.placeholder.getPizzaData().subscribe(
            {
            next :(res)=>{

                this.pizza = res.recipes
                console.log(this.pizza)
            },

            error :(err)=>{
                console.log(err)
            },

            complete :()=>{
                console.log("done")
            }
        }
        )
        
    }
}
