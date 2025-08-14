import { Placeholder } from './../services/placeholder';
import { Component } from '@angular/core';


@Component({
  selector: 'app-pizza',
  imports: [],
  templateUrl: './pizza.html',
  styleUrl: './pizza.css'
})
export class Pizza {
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