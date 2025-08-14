import { Component, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IMeal } from '../interfaces/i-meal';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-meals',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './meals.html',
  styleUrl: './meals.css'
})
export class Meals {}
