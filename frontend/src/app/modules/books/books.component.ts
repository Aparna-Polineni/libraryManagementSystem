import { Component } from '@angular/core';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html'
})
export class BooksComponent {
  books = [
    { title: 'Shiva Trilogy', author: 'Amish Tripathi' },
    { title: 'Mahabharat', author: 'Vyas Maharshi' }
  ];
}
