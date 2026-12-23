import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-attendants',
  styleUrl: './attendants.css',
  templateUrl: './attendants.html',
})
export class Attendants {
  displayedColumns: string[] = ['id', 'name','employeeId','position','', 'action']; 
}
