import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder
} from '@angular/forms';
import { Company } from '../company';

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.scss']
})
/**
 * Form component for creating and editing company information
 */
export class CompanyFormComponent implements OnInit {
  companyForm: FormGroup;

  @Input()
  company?: Company;

  @Input()
  isEditMode = false;

  @Output()
  saveCompany = new EventEmitter<Company>();

  private readonly companyNameControl = new FormControl('', Validators.required);
  private readonly addressOneControl = new FormControl('', Validators.required);
  private readonly addressTwoControl = new FormControl('');
  private readonly townControl = new FormControl('', Validators.required);
  private readonly cityControl = new FormControl('', Validators.required);
  private readonly postCodeControl = new FormControl('', Validators.required);
  private readonly countryControl = new FormControl('');
  private readonly contactEmailControl = new FormControl('', [Validators.required, Validators.email]);
  private readonly staffCountControl = new FormControl('');
  private readonly industryControl = new FormControl('');

  constructor(private readonly formBuilder: FormBuilder) {
    this.companyForm = this.formBuilder.group({
      companyName: this.companyNameControl,
      addressOne: this.addressOneControl,
      addressTwo: this.addressTwoControl,
      town: this.townControl,
      city: this.cityControl,
      postCode: this.postCodeControl,
      country: this.countryControl,
      contactEmail: this.contactEmailControl,
      staffCount: this.staffCountControl,
      industry: this.industryControl
    });
  }

  ngOnInit(): void {
    // Component initialized
  }

  /**
   * Handles form submission
   */
  onSubmit(): void {
    if (this.companyForm.valid) {
      this.saveCompany.emit(this.buildCompanyFromForm());
    }
  }

  /**
   * Creates a Company object from form values
   */
  private buildCompanyFromForm(): Company {
    const formValue = this.companyForm.value;
    return {
      companyName: formValue.companyName,
      address1: formValue.addressOne,
      address2: formValue.addressTwo,
      town: formValue.town,
      city: formValue.city,
      postcode: formValue.postCode,
      country: formValue.country,
      contactEmail: formValue.contactEmail,
      staffCount: formValue.staffCount,
      industry: formValue.industry
    };
  }
}
