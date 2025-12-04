import { Component, OnInit } from '@angular/core';
import { Client } from '../client';
import { ClientService } from '../client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-page',
  templateUrl: './client-page.component.html',
  styleUrls: ['./client-page.component.scss'],
  providers: [ClientService]
})
export class ClientPageComponent implements OnInit {
  clientList: Client[] = [];

  constructor(
    private readonly clientService: ClientService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllClients();
  }

  onSaveClient(client: Client): void {
    this.clientService.save(client).subscribe((savedClient: Client) => {
      this.clientList.push(savedClient);
      this.navigateToSearchPage();
    });
  }

  private loadAllClients(): void {
    this.clientService.getClients().subscribe((clients: Client[]) => {
      this.clientList = clients;
    });
  }

  private navigateToSearchPage(): void {
    this.router.navigateByUrl('/clients/search');
  }
}