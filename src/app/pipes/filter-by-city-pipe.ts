import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filterByCity' })
export class FilterByCityPipe implements PipeTransform {
  transform(users: any[], city: string): any[] {
    if (!city) return users;
    return users.filter(user =>
      user.address.city.toLowerCase().includes(city.toLowerCase())
    );
  }
}
