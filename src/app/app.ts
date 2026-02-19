import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Testservice } from './testservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('week5testing');
  
  firstname = '';
  lastname = '';
  fullDisplay = '';

  constructor(private testService: Testservice) {}

  submit() {
    this.fullDisplay = this.testService.fullName(this.firstname, this.lastname);
  }

}
