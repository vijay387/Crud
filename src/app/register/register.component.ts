import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name: string= "";
  lastName : string = "";

  user: any = null;

  onSubmit() {
    this.user = {
      firstName: this.name,
      lastName: this.lastName
    };
  }
}
