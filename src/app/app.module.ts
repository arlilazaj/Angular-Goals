import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ChildComponent } from './components/child/child.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MainComponent } from './components/main/main.component';
import { ReverseNamePipe, LekCurrencyPipe, FormatDatePipe } from './helpers/pipes';
import { HighlightDirective } from './directives/highlight.directive';
import { RegisterComponent } from './components/register/register.component';
import { SubmitButtonComponent } from './components/submit-button/submit-button.component';
import { LoginComponent } from './components/login/login.component';


@NgModule({
  declarations: [
    AppComponent,
    ChildComponent,
    ReverseNamePipe,
    LekCurrencyPipe,
    FormatDatePipe,
    MainComponent,
    HighlightDirective,
    RegisterComponent,
    SubmitButtonComponent,
    LoginComponent,
 

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
