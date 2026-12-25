import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Ticket } from '../../../type/ticket';
import { Project } from '../../../type/project';
import { CreateTicket } from '../../../type/create-ticket';

@Component({
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  selector: 'app-ticket-form',
  styleUrl: './ticket-form.css',
  templateUrl: './ticket-form.html',
})
export class TicketForm {
  tickets: Ticket[] = [];
  projects: Project[] = [];

  formBuilder = inject(FormBuilder);
  ticketForm = this.formBuilder.group({
    problemName: ['', [Validators.required, Validators.minLength(5)]],
    detail: [null, [Validators.required, Validators.minLength(10)]],
    dueDate: [null],
    projectName: [null, [Validators.required]],
    assignedTo: [null, [Validators.required]],
    status: [null, [Validators.required]],
    customerId: [null, [Validators.required]],
    priority: [null, [Validators.required]],
    solution: [null]
  });

  
   

  onSubmit() {
    if (this.ticketForm.invalid) {
      this.ticketForm.markAllAsTouched();
      return;
    }

    // let data : CreateTicket = {
    //   problemName:  this.ticketForm.get('problemName')?.value!,
    //   detail: '',
    //   assignedTo: this.ticketForm.get('assignedTo')?.value!,
    //   status: '6b2b5318353800f49fb1fb6e',
    //   priority: '',
    //   createdBy: 'id of create',
    //   updatedBy: 'id of create',
    // }
    // addTicket( data )



      console.log(this.ticketForm.value);
  }
}
