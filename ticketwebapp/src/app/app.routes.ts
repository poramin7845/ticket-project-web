import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Attendants } from './components/manage/attendants/attendants';
import { AttendantForm } from './components/manage/attendant-form/attendant-form';
import { Tickets } from './components/manage/tickets/tickets';
import { TicketForm } from './components/manage/ticket-form/ticket-form';

export const routes: Routes = [
    {
        path: "",
        component:Home
    },
    {
        path: "admin/tickets",
        component:Tickets
    },
    {
        path: "admin/tickets/add",
        component:TicketForm
    },
     {
        path: "admin/tickets/:id",
        component:TicketForm
    },
    {
        path: "admin/attendants",
        component:Attendants
    },
    {
        path: "admin/attendants/add",
        component:AttendantForm
    },
     {
        path: "admin/attendants/:id",
        component:AttendantForm
    }
];
