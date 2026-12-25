import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Ticket } from '../type/ticket';
import { CreateTicket } from '../type/create-ticket';

import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root',
})
export class TicketService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getAllTicket() {
        return this.http.get<Ticket[]>(environment.apiUrl + '/ticket');
    }
    getTicketById(id: string) {
        return this.http.get<Ticket>(environment.apiUrl + '/ticket/' + id);
    }
    addTicket(model: CreateTicket) {
        return this.http.post(environment.apiUrl + '/ticket', model);
    }
    updateTicket(id: string, model: string) {
        return this.http.put(environment.apiUrl + '/ticket/' + id, model);
    }
    deleteTicket(id: string) {
        return this.http.delete(environment.apiUrl + '/ticket/' + id);
    }
}
