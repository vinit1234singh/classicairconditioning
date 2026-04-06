import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {

  // ✅ Form Model
  form = {
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    address: '',
    message: ''
  };

  loading = false;
  showPopup = false;
  today: string = '';

  // 🔐 Store config separately (clean code)
  private readonly SERVICE_ID = 'service_58jzhge';
  private readonly TEMPLATE_ID = 'template_pu21t0n';
  private readonly PUBLIC_KEY = 'glGYR_4n4GZ9NjxI7';

  ngOnInit(): void {
    // ✅ Initialize EmailJS ONCE
    emailjs.init(this.PUBLIC_KEY);

    // ✅ Set minimum date (today)
    const d = new Date();
    this.today = d.toISOString().split('T')[0];
  }

  // ✅ Submit Handler
  async submitForm(formRef: NgForm): Promise<void> {

    // 🚫 Validate form
    if (formRef.invalid) {
      alert('⚠ Please fill all required fields correctly');
      return;
    }

    // 🚫 Prevent multiple clicks
    if (this.loading) return;

    this.loading = true;

    try {
      // ✅ Template Params (must match EmailJS template)
      const templateParams = {
        name: this.form.name,
        email: this.form.email,
        phone: this.form.phone,
        service: this.form.service,
        date: this.form.date,
        time: this.form.time,
        address: this.form.address,
        message: this.form.message,
        subject: 'AC Service Booking Confirmation',
        main_message: 'Your AC service appointment has been successfully booked.'
      };

      console.log('Sending Email:', templateParams);

      // ✅ Send Email
      const response = await emailjs.send(
        this.SERVICE_ID,
        this.TEMPLATE_ID,
        templateParams
      );

      console.log('✅ SUCCESS!', response.status, response.text);

      // ✅ Success UI
      this.showPopup = true;

      setTimeout(() => {
        this.showPopup = false;
      }, 3000);

      // ✅ Reset form
      formRef.resetForm();

    } catch (error) {
      console.error('❌ FAILED...', error);
      alert('❌ Failed to send booking. Try again.');
    } finally {
      // ✅ Always stop loader
      this.loading = false;
    }
  }

  // ✅ Close popup manually
  closePopup(): void {
    this.showPopup = false;
  }
}