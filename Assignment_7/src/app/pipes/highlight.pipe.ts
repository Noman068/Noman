import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {
  transform(text: string, searchTerm: string): string {
    if (!searchTerm || !text) {
      return text;
    }

   
    if (text.toLowerCase() === searchTerm.toLowerCase()) {
      return `<mark>${text}</mark>`;
    }

   
    return text;
  }
}
