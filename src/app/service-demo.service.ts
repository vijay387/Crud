import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ServiceDemoService {
 private url = "http://localhost:5000/api/StudentApi";
constructor(private http: HttpClient) {}


 getStudent():Observable<any>{
   return this.http.get<any>(this.url);
 }

  name (){
    return 'hii';
  } 
  FullData(){
    const First = "Vijay"
    const Last = "Mundkar";
   const FullName =`${First} ${Last} `;
    return FullName;

  }
  getName(name : string):string
  {
    return name;
  }
}
