//import { Component } from '@angular/core';
import { Student } from '../module/student.module';
import { StudentService } from '../servic/students.servic';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-showStudentsTable',
  templateUrl: './showStudentsTable.component.html',
  styleUrls: ['./showStudentsTable.component.css']
})
export class showStudentsTableComponent implements OnInit{
constructor(private itemStudentServis:StudentService){}
  list:Student[]=[];
ngOnInit(): void {
  debugger
  this.itemStudentServis.getList().subscribe(data => {
    this.list = data; // כאן אתה מקבל את הנתונים ומאחסן אותם במערך
  });

}

}