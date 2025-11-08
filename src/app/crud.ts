import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from './iuser';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
   url:string = 'http://localhost:3000/Users';

   constructor(private http:HttpClient){}


   getData(){
    return this.http.get<Iuser[]>(this.url);
   }

   postData(data: Iuser){
    return this.http.post(this.url,data)
   }

   getDataById(id: string){
    return this.http.get<Iuser>(`${this.url}/${id}`) 
   }

   putDataById(id:string, newData: Iuser){
      return this.http.put(`${this.url}/${id}`,newData)
   }

   deleteData(id:string){
    return this.http.delete(`${this.url}/${id}`)
   }
}
