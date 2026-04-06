import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('AC Repair in Hajipur | Classic AC');

    this.meta.addTags([
      { name: 'description', content: 'Best AC repair in Hajipur. Fast and affordable service.' }
    ]);
  }
}