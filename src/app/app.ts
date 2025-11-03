import {Component, signal, WritableSignal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Todoform} from './todoform/todoform';
import {Todolist} from './todolist/todolist';

@Component({
  selector: 'app-root',
  imports: [ Todoform, Todolist],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-signal-two');

  tasks: WritableSignal<string[]> = signal([]);
}
