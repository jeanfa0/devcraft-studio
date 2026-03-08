import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; 
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),     // Esto activa tus rutas
    provideHttpClient()        // ESTO elimina el error NG0201 de raíz
  ]
}).catch(err => console.error(err));