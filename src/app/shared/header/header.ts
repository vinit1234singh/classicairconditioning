import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ ADD THIS
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,              // ✅ ADD THIS if not already
  imports: [CommonModule,RouterModule],       // ✅ REQUIRED
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}