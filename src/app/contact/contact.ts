import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, FormsModule, NgIf, NgFor],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  messageSent = false;
  sending = false;

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'contacto@devcraft.studio'
    },
    {
      icon: '📱',
      label: 'Teléfono',
      value: '+51 987 654 321'
    },
    {
      icon: '📍',
      label: 'Dirección',
      value: 'Lima, Perú'
    },
    {
      icon: '🕒',
      label: 'Horarios',
      value: 'Lunes - Viernes: 9:00 AM - 6:00 PM'
    }
  ];

  onSubmit() {
    if (this.sending) return;
    this.sending = true;

    // Simulación de envío (aquí conectarías tu API o EmailJS)
    setTimeout(() => {
      this.messageSent = true;
      this.sending = false;
      this.formData = { name: '', email: '', subject: '', message: '' };
    }, 1500);
  }
}