import { Injectable } from "@angular/core";
import { Student } from "../module/student.module";
import { BehaviorSubject, Observable } from "rxjs";
import { HttpClient } from '@angular/common/http';
@Injectable({providedIn:'root'})
export class StudentService{
    private reloadBehavior: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    reload$: Observable<boolean> = this.reloadBehavior.asObservable()
    //--------------------------------
    students:Student[]=[];
    //--------------------------------
    constructor(private httpCleint:HttpClient) { }
    getList(): Observable<Student[]>{ 
      debugger
      let url = 'http://localhost:4000/api/students';
      console.log("data= "+this.httpCleint.get<Student[]>(url))
      return this.httpCleint.get<Student[]>(url);
    } 
    
    setReload(){
        let bool = this.reloadBehavior.value;
        this.reloadBehavior.next(!bool);
      }
}