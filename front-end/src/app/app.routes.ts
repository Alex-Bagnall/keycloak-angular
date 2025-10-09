import { Routes } from '@angular/router';
import {WelcomeComponent} from './components/welcome/welcome.component';
import {RetailerComponent} from "./components/retailer/retailer.component";
import {ConsumerComponent} from "./components/consumer/consumer.component";
import {UnauthorisedComponent} from "./components/unauthorised/unauthorised.component";

 export const routes: Routes = [
  { path: 'welcome', component: WelcomeComponent },
  { path: 'retailer', component: RetailerComponent },
  { path: 'consumer', component: ConsumerComponent },
  { path: 'unauthorised', component: UnauthorisedComponent }
 ];
