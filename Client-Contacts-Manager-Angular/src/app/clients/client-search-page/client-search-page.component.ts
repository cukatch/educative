import { Component, OnInit } from '@angular/core';
import { ClientService } from '../client.service';
import { Client } from '../client';

@Component({
  selector: 'app-client-search-page',
  templateUrl: './client-search-page.component.html',
  styleUrls: ['./client-search-page.component.scss']
})
export class ClientSearchPageComponent implements OnInit {
  clientList: Client[] = [];

  constructor(private readonly clientService: ClientService) {}

  ngOnInit(): void {
    this.loadAllClients();
  }

  onSearch(searchTerm: string): void {
    if (searchTerm) {
      this.searchClientsByName(searchTerm);
    } else {
      this.loadAllClients();
    }
  }

  private loadAllClients(): void {
    this.clientService.getClients().subscribe((clients: Client[]) => {
      this.clientList = clients;
    });
  }

  private searchClientsByName(searchTerm: string): void {
    this.clientService.search(searchTerm).subscribe((clients: Client[]) => {
      this.clientList = clients;
    });
  }
}

