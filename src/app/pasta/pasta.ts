import { Placeholder } from './../services/placeholder';
import { Component } from '@angular/core';
import { IMeal } from '../interfaces/i-meal';
import { error } from 'console';

@Component({
  selector: 'app-pasta',
  imports: [],
  templateUrl: './pasta.html',
  styleUrl: './pasta.css'
})
export class Pasta {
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