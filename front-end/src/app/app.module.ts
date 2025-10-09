// my-feature.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {RouterModule} from '@angular/router';
import {AppComponent} from './app.component';
import {WelcomeComponent} from './components/welcome/welcome.component';
import {routes} from './app.routes';
import {BrowserModule} from '@angular/platform-browser';
import {RetailerComponent} from "./components/retailer/retailer.component";
import {ConsumerComponent} from "./components/consumer/consumer.component";
import {UnauthorisedComponent} from "./components/unauthorised/unauthorised.component";

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    RetailerComponent,
    ConsumerComponent,
    UnauthorisedComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    RouterModule.forRoot(routes)
    // Other modules this feature needs
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
