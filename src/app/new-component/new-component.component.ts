import { Component, inject } from '@angular/core';
import { ServiceDemoService } from '../service-demo.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-component',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './new-component.component.html',
  styleUrl: './new-component.component.css'
})
export class NewComponentComponent {

Result = inject(ServiceDemoService).name();
Full=inject(ServiceDemoService).FullData();
GetName=inject(ServiceDemoService).getName("CV");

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



