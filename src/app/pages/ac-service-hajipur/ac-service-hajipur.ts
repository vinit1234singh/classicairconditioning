import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ac-service-hajipur',
  imports: [],
  templateUrl: './ac-service-hajipur.html',
  styleUrl: './ac-service-hajipur.css',
})
export class AcServiceHajipur {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('AC Repair in Hajipur Bihar | Classic AC');

    this.meta.updateTag({
      name: 'description',
      content: 'Best AC repair in Hajipur Bihar. Fast service, installation, gas filling at affordable price.'
    });
  }
}
