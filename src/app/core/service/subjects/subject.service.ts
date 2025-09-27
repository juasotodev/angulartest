import { Injectable } from '@angular/core';
import { ReplaySubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  private messageSubject = new ReplaySubject<string>(2);

  sendMessage(message: string) {
    this.messageSubject.next(message);
  }

  getMessage() {
    return this.messageSubject.asObservable();
  }

  logic() {
    this.sendMessage('Emitir el mensaje 1');
    this.sendMessage('Emitir el mensaje 2');
    this.sendMessage('Emitir el mensaje 3');
    const subject = this.getMessage();
    subject.subscribe(msg => console.log('Observer 1: ' + msg));
    this.sendMessage('Emitir el mensaje 4');
    subject.subscribe(msg => console.log('Observer 2: ' + msg));
    this.sendMessage('Emitir el mensaje 5');
    this.sendMessage('Emitir el mensaje 6');
    this.sendMessage('Emitir el mensaje 7');
    subject.subscribe(msg => console.log('Observer 3: ' + msg));
  }

}
