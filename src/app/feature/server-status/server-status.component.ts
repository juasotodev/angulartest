import { Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.scss'
})
export class ServerStatusComponent implements OnInit, OnDestroy {

  currentStatus: 'offline' | 'online' | 'unknown' = 'offline';
  //private interval?: NodeJS.Timeout;
  private interval?: ReturnType<typeof setInterval>;  
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    console.log('ON INIT');
    this.interval = setInterval(() => {
      const rnd = Math.random();
      if (rnd < 0.5) {
        this.currentStatus = 'online';
      } else if (rnd < 0.9) {
        this.currentStatus = 'offline';
      } else {
        this.currentStatus = 'unknown';
      }
    }, 5000);

    this.destroyRef.onDestroy(() => {
      clearTimeout(this.interval); //sugar
    });
  }

  ngAfterViewInit(): void {
    console.log('AFTER VIEW INIT');
  }

  ngOnDestroy(): void {
    // clearTimeout(this.interval);
  }
}
