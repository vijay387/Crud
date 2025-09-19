import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NewComponentComponent } from './new-component/new-component.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RegisterComponent,NewComponentComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'Demo_Angular';

 employee = [
   { name: 'Vijay', age: 25, profession: 'Engineer' },
    { name: 'Neha', age: 30, profession: 'Designer' },
    { name: 'Amit', age: 28, profession: 'Manager' },
    { name: 'Sneha', age: 24, profession: 'Tester' },
    {name: 'Sneha', age: 24, profession: 'Tester' }
 ];



}

