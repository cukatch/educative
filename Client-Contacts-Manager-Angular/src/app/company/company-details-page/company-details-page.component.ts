import { Component, OnDestroy, OnInit } from '@angular/core';
import { CompanyService } from '../company.service';
import { Company } from '../company';
import { Router, ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-company-page',
  templateUrl: './company-details-page.component.html',
  styleUrls: ['./company-details-page.component.scss']
})
export class CompanyDetailsPageComponent implements OnInit, OnDestroy {
  selectedCompany?: Company;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly companyService: CompanyService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const companyID = this.route.snapshot.paramMap.get('id');
    if (companyID) {
      this.companyService.getCompanyByID(companyID)
        .pipe(takeUntil(this.destroy$))
        .subscribe((company: Company) => {
          this.selectedCompany = company;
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

  onEditClick(company: Company): void {
    this.router.navigateByUrl(`/company/edit/${company.id}`);
  }

  onDeleteClick(company: Company): void {
    if (company.id) {
      this.companyService.deleteCompany(company.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          this.navigateToSearchPage();
        });
    }
  }

  onSaveClick(company: Company): void {
    this.companyService.updateCompany(company)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.navigateToSearchPage();
      });
  }

  private navigateToSearchPage(): void {
    this.router.navigateByUrl('/company/search');
  }
}