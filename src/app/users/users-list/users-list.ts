import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CapitalizeNamePipe } from "../../pipes/capitalize-name-pipe";

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.html',
  styleUrls: ['./users-list.scss'],
  imports: [CapitalizeNamePipe]
})
export class UsersListComponent implements OnInit {
  users: any[] = [];
  cityFilter: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get('https://jsonplaceholder.typicode.com/users')
      .subscribe((data: any) => this.users = data);
  }
}

