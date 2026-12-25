import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Customer } from '../type/customer';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root',
})
export class CustomerService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getAllCustomer() {
            return this.http.get<Customer[]>(environment.apiUrl + '/customer');
        }
        getCustomerById(id: string) {
            return this.http.get<Customer>(environment.apiUrl + '/customer/' + id);
        }
        addCustomer(model: Customer) {
            return this.http.post(environment.apiUrl + '/customer', model);
        }
        updateCustomer(id: string, model: string) {
            return this.http.put(environment.apiUrl + '/customer/' + id, model);
        }
        deleteCustomer(id: string) {
            return this.http.delete(environment.apiUrl + '/customer/' + id);
        }
}
