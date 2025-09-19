import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ServiceDemoService } from '../service-demo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
   students: any[] = [];

  constructor(private service: ServiceDemoService) {}

  ngOnInit(): void {
    this.service.getStudent().subscribe({
      next: (data) => {
        console.log('Data from API:', data);
        this.students = data;
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }

}
