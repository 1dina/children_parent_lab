import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'contains'
})
export class ContainsPipe implements PipeTransform {
  transform(arr: any[], search: string, prop: string): any[] {
    if (!search) return arr;
    return arr.filter(item =>
      item[prop].toLowerCase().includes(search.toLowerCase())
    );
  }
}