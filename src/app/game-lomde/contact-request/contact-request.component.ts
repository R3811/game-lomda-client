import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-request',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-request.component.html',
  styleUrl: './contact-request.component.scss'
})
export class ContactRequestComponent {
 showBox = false;
  showForm = false;
  email: string = '';

  toggleContactBox() {
    this.showBox = !this.showBox;
    if (!this.showBox) this.showForm = false;
  }
 
 sendMail() {
  window.location.href = "mailto:R4193811@gmail.com";
 }
}
