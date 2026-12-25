import { Component, inject } from '@angular/core';
import { Ticket } from '../../../type/ticket';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../../services/ticket';
import { StatusService } from '../../../services/status';
import { Status } from '../../../type/status';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  tickets: Ticket[] = [];
  statuses: Status[] = [];
  searchText = '';
  selectedStatus = 'All';
  showModal = false;
  isEdit = false;
  formData: Ticket = this.emptyForm();
  ticketService = inject(TicketService);
  statusService = inject(StatusService);
  // private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.ticketService.getAllTicket().subscribe((result) => {
      console.log(result);
      this.tickets = result;

      this.statusService.getAllStatus().subscribe((result) => {
        console.log('status here!!!!!', result)
        this.statuses = result;
      })
      // this.cdr.markForCheck();
    });
  }
  emptyForm(): Ticket {
    return {
      _id: '',
      problemName: '',
      detail: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: undefined,
      assignedTo: { _id: '', name: '', position: '' },
      status: { _id: '', statusName: '' },
      customerId: undefined,
      priority: 'Medium',
      solution: undefined,
      createdBy: '',
      updatedBy: '',
      conversations: []
    };
  }

  get filteredTickets(): Ticket[] {
    //NOTE. understand this again
    return this.tickets.filter(ticket => {

      const keyword = this.searchText.toLowerCase();

      const matchSearch =
        ticket.problemName.toLowerCase().includes(keyword) ||
        ticket.detail.toLowerCase().includes(keyword) ||
        ticket.assignedTo.name.toLowerCase().includes(keyword) ||
        ticket.assignedTo.position.toLowerCase().includes(keyword);

      const matchStatus =
        this.selectedStatus === 'All' ||
      ticket.status.statusName === this.selectedStatus;

      return matchSearch && matchStatus;
    });
  }

  openAddModal() {
    this.isEdit = false;
    this.formData = this.emptyForm();
    this.showModal = true;
  }

  openEditModal(ticket: Ticket) {
    this.isEdit = true;
    this.formData = { ...ticket };
    this.showModal = true;
  }





  closeModal() {
    this.showModal = false;
  }
}
