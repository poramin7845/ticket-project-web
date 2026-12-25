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

  filterTicketDate(){
    console.log('filterTicketDate() ถูกเรียกใช้งานแล้ว');
    console.log('start date here!!',this.startDate)
    console.log('end date here!!',this.endDate)
  
    
    // .BEFORE
    // .AFTER
    
    // เอา startdate-endDate ที่ได้มาจาก type = date นำมา = createAt ใน DB
    // ถ้าตรงกันให้แสดงข้อมูลที่มีใน DB 
    // ถ้าไม่ก็ไม่แสดงข้อมูล

  }

  get filteredTickets(): Ticket[] {
    // array of Ticket


    //NOTE. understand this again
    return this.tickets.filter(ticket => {

      const keyword = this.searchText.toLowerCase();
  
      const matchSearch =
        ticket.problemName.toLowerCase().includes(keyword) ||
        ticket.assignedTo.name.toLowerCase().includes(keyword) ||
        ticket.assignedTo.position.toLowerCase().includes(keyword) ||
        ticket.customerId?.name.toLowerCase().includes(keyword);

      const matchStatus =
        this.selectedStatus === 'All' ||
        ticket.status.statusName === this.selectedStatus;

      const matchPriority =
        this.selectedPriority === 'All' ||
        ticket.priority.priorityName === this.selectedPriority;

        // DATE TIME
// 
// 

      return matchSearch && matchStatus && matchPriority;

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
