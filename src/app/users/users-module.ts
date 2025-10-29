import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersListComponent } from './users-list/users-list';
import { CapitalizeNamePipe } from '../pipes/capitalize-name-pipe';
import { FilterByCityPipe } from '../pipes/filter-by-city-pipe';

@NgModule({
  declarations: [
    UsersListComponent,
    FilterByCityPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    CapitalizeNamePipe
  ],
  exports: [UsersListComponent
    
  ]
})
export class UsersModule {}
