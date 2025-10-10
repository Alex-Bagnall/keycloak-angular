import {APP_INITIALIZER, NgModule} from '@angular/core';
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
import {AuthGuard} from './guards/authguard';
import {KeycloakBearerInterceptor, KeycloakService} from 'keycloak-angular';
import {KeycloakConfig} from 'keycloak-js/lib/keycloak';
import {HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi} from "@angular/common/http";

export const keycloakConfig: KeycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'Autotrader',
  clientId: 'front-end-2'
};

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: keycloakConfig,
      initOptions: {
        onLoad: 'check-sso',
        checkLoginIframe: false,
        silentCheckSsoRedirectUri:
          window.location.origin + '/assets/silent-check-sso.html'
      }
    });
}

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
    RouterModule.forRoot(routes),
  ],
  providers: [
    KeycloakService,
    AuthGuard,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService]
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: KeycloakBearerInterceptor,
      multi: true
    },
    provideHttpClient(
      withInterceptorsFromDi()
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
