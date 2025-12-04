import { Component, OnInit } from "@angular/core";
import { CompanyService } from "../company.service";
import { Router } from "@angular/router";
import { Company } from "../company";

@Component({
    selector: 'app-company-page',
    templateUrl: './company-page.component.html',
    styleUrls: ['./company-page.component.scss']
})
export class CompanyPageComponent implements OnInit {
  companyList: Company[] = [];

  constructor(
    private readonly companyService: CompanyService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllCompanies();
  }

  onSaveCompany(company: Company): void {
    this.companyService.save(company).subscribe((savedCompany: Company) => {
      this.companyList.push(savedCompany);
      this.navigateToSearchPage();
    });
  }

  private loadAllCompanies(): void {
    this.companyService.getCompanyList().subscribe((companies: Company[]) => {
      this.companyList = companies;
    });
  }

  private navigateToSearchPage(): void {
    this.router.navigateByUrl('/company/search');
  }
}
