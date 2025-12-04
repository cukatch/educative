import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../company.service';
import { Company } from '../company';

@Component({
  selector: 'app-company-search-page',
  templateUrl: './company-search-page.component.html',
  styleUrls: ['./company-search-page.component.scss']
})
export class CompanySearchPageComponent implements OnInit {
  companyList: Company[] = [];

  constructor(private readonly companyService: CompanyService) {}

  ngOnInit(): void {
    this.loadAllCompanies();
  }

  onSearch(searchTerm: string): void {
    if (searchTerm) {
      this.searchCompaniesByName(searchTerm);
    } else {
      this.loadAllCompanies();
    }
  }

  private loadAllCompanies(): void {
    this.companyService.getCompanyList().subscribe((companies: Company[]) => {
      this.companyList = companies;
    });
  }

  private searchCompaniesByName(searchTerm: string): void {
    this.companyService.search(searchTerm).subscribe((companies: Company[]) => {
      this.companyList = companies;
    });
  }
}
