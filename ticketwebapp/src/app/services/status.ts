import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Status } from '../type/status';

@Injectable({
    providedIn: 'root',
})
export class StatusService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getAllStatus() {
        return this.http.get<Status[]>(environment.apiUrl + '/status');
    }
    getStatusById(id: string) {
        return this.http.get<Status>(environment.apiUrl + '/status/' + id);
    }
    addStatus(model: Status) {
        return this.http.post(environment.apiUrl + '/status', model);
    }
    updateStatus(id: string, model: string) {
        return this.http.put(environment.apiUrl + '/status/' + id, model);
    }
    deleteStatus(id: string) {
        return this.http.delete(environment.apiUrl + '/status/' + id);
    }
}
