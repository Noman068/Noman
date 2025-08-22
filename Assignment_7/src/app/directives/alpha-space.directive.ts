import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appAlphaSpace]',
  standalone: true
})
export class AlphaSpaceDirective {

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const key = event.key;

    
    const controlKeys = [
      'Backspace', 'Tab', 'Enter', 'Escape',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
      'Home', 'End'
    ];

    if (controlKeys.includes(key) || event.ctrlKey || event.metaKey) {
      return;
    }

   
    if (!/^[a-zA-Z ]$/.test(key)) {
      event.preventDefault();
    }
  }
}
