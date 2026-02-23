import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';
import { Contact } from './pages/contact/contact';
import { Home } from './pages/home/home';
import { StudentsLeadComponent } from './pages/students-lead/students-lead.Component';
import { OrdersComponent } from './pages/orders/orders.component';
import { Courses } from './pages/courses/courses';
import { Professions } from './pages/professions/professions';

export const routes: Routes = [

 // default page
  { path: '', component: Home, pathMatch: 'full' },

  // pages
  { path: 'about', component: About },
  { path: 'services', component: Services },
  { path: 'contact', component: Contact },
  { path: 'students-lead',component:StudentsLeadComponent},
  { path: 'orders',component:OrdersComponent},
  { path: 'courses',component:Courses},
  { path: 'professions',component:Professions},

  // optional: handle wrong URLs
  { path: '**', redirectTo: '' }
];
