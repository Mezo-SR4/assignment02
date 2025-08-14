import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Meals } from './meals/meals';
import { Team } from './team/team';
import { Seafood } from './seafood/seafood';
import { Pasta } from './pasta/pasta';
import { Pizza } from './pizza/pizza';


export const routes: Routes = [
  {path:"" , component:Home},
  {path:"home" , component:Home},
  {path:"about" , component:About},
  {path:"meals" , component:Meals , children : [
    {path:"" , component:Seafood},
    {path:"seafood" , component:Seafood},
    {path:"pasta" , component:Pasta},
    {path:"pizza" , component:Pizza},
  ]},
  {path:"team" , component:Team},
  {path:"contact" , component:Contact}
];