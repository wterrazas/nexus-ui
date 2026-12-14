import '@angular/compiler';
import { Component, ElementRef, inject, VERSION } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { createAppearance } from 'nexus-ui/appearance';
import { mountFeedback } from 'nexus-ui/feedback';
import template from './template.html';

class Billing {
  host = inject(ElementRef).nativeElement;
  appearance = createAppearance();

  ngAfterViewInit() {
    this.dispose = mountFeedback(this.host);
    const sync = ({ direction }) => {
      document.querySelector('#bootstrap').href = direction === 'rtl' ? 'assets/bootstrap.rtl.min.css' : 'assets/bootstrap.min.css';
    };
    sync(this.appearance.getState());
    this.appearance.subscribe(sync);
    this.host.dataset.runtime = VERSION.full;
  }

  theme() {
    this.appearance.setMode(this.appearance.getState().theme === 'dark' ? 'light' : 'dark');
  }

  direction() {
    this.appearance.setDirection(this.appearance.getState().direction === 'ltr' ? 'rtl' : 'ltr');
  }

  ngOnDestroy() {
    this.dispose();
    this.appearance.dispose();
  }
}
Component({ selector: 'nexus-billing', standalone: true, template })(Billing);
bootstrapApplication(Billing);
