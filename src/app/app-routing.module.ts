import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { showStudentsTableComponent } from './showStudentsTable/showStudentsTable.component';

const routes: Routes = [
  {path:'', component:showStudentsTableComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
