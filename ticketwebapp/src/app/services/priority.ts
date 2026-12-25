import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Priority } from '../type/priority';

@Injectable({
    providedIn: 'root',
})
export class PriorityService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getAllPriority() {
        return this.http.get<Priority[]>(environment.apiUrl + '/priority');
    }
    getPriorityById(id: string) {
        return this.http.get<Priority>(environment.apiUrl + '/priority/' + id);
    }
    addPriority(model: Priority) {
        return this.http.post(environment.apiUrl + '/priority', model);
    }
    updatePriority(id: string, model: string) {
        return this.http.put(environment.apiUrl + '/priority/' + id, model);
    }
    deletePriority(id: string) {
        return this.http.delete(environment.apiUrl + '/priority/' + id);
    }
}
