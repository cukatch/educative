import { Component, OnDestroy, OnInit } from '@angular/core';
import { ClientService } from '../client.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Client } from '../client';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-client-details-page',
  templateUrl: './client-details-page.component.html',
  styleUrls: ['./client-details-page.component.scss']
})
export class ClientDetailsPageComponent implements OnInit, OnDestroy {
  selectedClient?: Client;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly clientService: ClientService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    const clientID = this.route.snapshot.paramMap.get('id');
    if (clientID) {
      this.clientService.getClientByID(clientID)
        .pipe(takeUntil(this.destroy$))
        .subscribe((res: Client) => {
          this.selectedClient = res;
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearchClick(): void {
    this.navigateToSearchPage();
  }

  onEditClick(client: Client): void {
    this.router.navigateByUrl(`/clients/edit/${client.id}`);
  }

  onDeleteClick(client: Client): void {
    if (client.id) {
      this.clientService.deleteClient(client.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          this.navigateToSearchPage();
        });
    }
  }

  onSaveClick(client: Client): void {
    this.clientService.updateClient(client)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.navigateToSearchPage();
      });
  }

  private navigateToSearchPage(): void {
    this.router.navigateByUrl('/clients/search');
  }
}

