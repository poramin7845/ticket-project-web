import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Attendants } from './components/manage/attendants/attendants';
import { AttendantForm } from './components/manage/attendant-form/attendant-form';

export const routes: Routes = [
    {
        path: "",
        component:Home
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
