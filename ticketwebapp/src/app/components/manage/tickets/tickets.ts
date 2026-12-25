import { ChangeDetectorRef, Component, DebugElement, inject } from '@angular/core';
import { Ticket } from '../../../type/ticket';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../../services/ticket';
import { StatusService } from '../../../services/status';
import { Status } from '../../../type/status';
import { RouterLink } from '@angular/router';
import { Priority } from '../../../type/priority';
import { PriorityService } from '../../../services/priority';
import { Customer } from '../../../type/customer';
import { CustomerService } from '../../../services/customer';
import { create } from 'domain';
import { createDeflate } from 'zlib';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  tickets: Ticket[] = [];
  statuses: Status[] = [];
  priorities: Priority[] = [];
  customers: Customer[] = [];
  searchText = '';
  selectedStatus = 'All';
  selectedPriority = 'All';
  startDate: string = '';
  endDate: string = '';
  showModal = false;
  isEdit = false;
  formData: Ticket = this.emptyForm();
  ticketService = inject(TicketService);
  statusService = inject(StatusService);
  priorityService = inject(PriorityService);
  customerService = inject(CustomerService);
  private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.ticketService.getAllTicket().subscribe((result) => {
      console.log('data tickets here!!!!!', result)
      this.tickets = result;
      this.cdr.markForCheck();
    });
    this.statusService.getAllStatus().subscribe((result) => {
      console.log('status here!!!!!', result)
      this.statuses = result;
    })
    this.priorityService.getAllPriority().subscribe((result) => {
      console.log('priority here!!!!!', result)
      this.priorities = result;
    })
    this.customerService.getAllCustomer().subscribe((result) => {
      console.log('customer here!!!!!', result)
      this.customers = result;
    })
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
      priority: { _id: '', priorityName: '' },
      status: { _id: '', statusName: '' },
      customerId: { _id: '', name: '' },
      solution: undefined,
      createdBy: '',
      updatedBy: '',
      conversations: []
    };
  }

  //   filterTicketDate() {

  //   const start = this.startDate ? new Date(this.startDate).setHours(0, 0, 0, 0) : 0;
  //   const end = this.endDate ? new Date(this.endDate).setHours(23, 59, 59, 999) : Infinity;

  //   this.tickets = this.tickets.filter((res: any) => {
  //     const date = new Date(res.createdAt).getTime();
  //     return date >= start && date <= end;
  //   });

  //   console.log(this.filteredTickets);
  // }
  // filterTicketDate() {

  //   console.log('filterTicketDate() ถูกเรียกใช้งานแล้ว');
  //   console.log('Start Date:', this.startDate);
  //   console.log('End Date:', this.endDate);

  //   const start = this.startDate
  //     ? new Date(`${this.startDate}T00:00:00`)
  //     : null;

  //   const end = this.endDate
  //     ? new Date(`${this.endDate}T23:59:59.999`)
  //     : null;

  //   let dataFilter = this.tickets.filter((res: any) => {

  //     const createdAt = new Date(res.createdAt);

  //     // ตรวจสอบ Start Date
  //     if (start && createdAt < start) {
  //       return false;
  //     }

  //     // ตรวจสอบ End Date
  //     if (end && createdAt > end) {
  //       return false;
  //     }

  //     return true;
  //   });

  //   console.log('Filtered Tickets:', dataFilter);

  //   this.tickets = dataFilter;
  // }

  get filteredTickets(): Ticket[] {
    // array of Ticket


    //NOTE. understand this again
    return this.tickets.filter(ticket => {

      const keyword = this.searchText.toLowerCase();

      const start = this.startDate
        ? new Date(this.startDate).setHours(0, 0, 0, 0)
        : 0;

      const end = this.endDate
        ? new Date(this.endDate).setHours(23, 59, 59, 999)
        : Infinity;
      console.log("start date:", start);
      console.log("end date:", end);


      const matchSearch =
        ticket.problemName.toLowerCase().includes(keyword) ||
        ticket.assignedTo.name.toLowerCase().includes(keyword) ||
        ticket.assignedTo.position.toLowerCase().includes(keyword) ||
        ticket.customerId?.name.toLowerCase().includes(keyword);
      // console.log(matchSearch);


      const matchStatus =
        this.selectedStatus === 'All' ||
        ticket.status.statusName === this.selectedStatus;
      // console.log(matchStatus);

      const matchPriority =
        this.selectedPriority === 'All' ||
        ticket.priority.priorityName === this.selectedPriority;
      // console.log(matchPriority);
      // DATE TIME
      // const matchDateTime =
      const date = new Date(ticket.createdAt).getTime();
      console.log(date);

      const matchDate =
        date >= start && date <= end;
      console.log(matchDate);

      return matchSearch && matchStatus && matchPriority && matchDate;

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
