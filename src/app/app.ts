import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initializeApp } from 'firebase/app';
import { getMessaging } from 'firebase/messaging';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] 
})
export class App {
  protected readonly title = signal('ride-app');

  constructor() {
    const firebaseApp = initializeApp(environment.firebaseConfig);
    const messaging = getMessaging(firebaseApp);

    console.log('Firebase y Cloud Messaging inicializados', messaging);
  }
}
