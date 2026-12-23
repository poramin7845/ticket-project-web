import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { environment } from '../../environments/environment';
import { Attendant } from '../type/attendant';

@Injectable({
    providedIn: 'root',
})
export class AttendantService {
    private readonly http = inject(HttpClient);
    constructor() { }

    // getAllAttendant(){
    //     return this.getAllAttendant<Attendant[]>(environment.apiUrl +'/attendant');
    // }
}
