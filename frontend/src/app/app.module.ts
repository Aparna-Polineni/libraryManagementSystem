import {NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { BooksModule } from './modules/books/books.module';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BooksModule],
  bootstrap: [AppComponent]
})
export class AppModule { }