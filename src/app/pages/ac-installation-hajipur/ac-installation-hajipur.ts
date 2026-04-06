import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ac-installation-hajipur',
  imports: [],
  templateUrl: './ac-installation-hajipur.html',
  styleUrl: './ac-installation-hajipur.css',
})
export class AcInstallationHajipur implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('AC Repair in Hajipur Bihar | Classic AC');

    this.meta.updateTag({
      name: 'description',
      content: 'Best AC repair in Hajipur Bihar. Fast service, installation, gas filling at affordable price.'
    });
  }
}
