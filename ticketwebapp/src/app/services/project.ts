import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Project } from '../type/project';
import { environment } from '../../environments/environment';


@Injectable({
    providedIn: 'root',
})
export class ProjectService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getAllProject() {
        return this.http.get<Project[]>(environment.apiUrl + '/project');
    }
    getProjectById(id: string) {
        return this.http.get<Project>(environment.apiUrl + '/project/' + id);
    }
    addProject(model: Project) {
        return this.http.post(environment.apiUrl + '/project', model);
    }
    updateProject(id: string, model: string) {
        return this.http.put(environment.apiUrl + '/project/' + id, model);
    }
    deleteProject(id: string) {
        return this.http.delete(environment.apiUrl + '/project/' + id);
    }

}
