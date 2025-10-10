import { Routes } from '@angular/router';
import {WelcomeComponent} from './components/welcome/welcome.component';
import {RetailerComponent} from "./components/retailer/retailer.component";
import {ConsumerComponent} from "./components/consumer/consumer.component";
import {UnauthorisedComponent} from "./components/unauthorised/unauthorised.component";
import {AuthGuard} from './guards/authguard';

 export const routes: Routes = [
  { path: 'welcome', component: WelcomeComponent },
   { path: 'consumer',
     component: ConsumerComponent,
     canActivate: [AuthGuard],
     data: { roles: ['consumer'] }},
   { path: 'retailer',
     component: RetailerComponent,
     canActivate: [AuthGuard],
     data: { roles: ['retailer'] }
   },
  { path: 'unauthorised', component: UnauthorisedComponent }
 ];
