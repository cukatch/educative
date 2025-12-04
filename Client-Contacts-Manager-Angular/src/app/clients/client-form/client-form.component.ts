import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Client } from '../client';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.scss']
})
/**
 * Form component for creating and editing client information
 */
export class ClientFormComponent {
  clientForm: FormGroup;

  @Input()
  client?: Client;

  @Input()
  isEditMode = false;

  @Output()
  saveClient = new EventEmitter<Client>();

  private readonly firstnameControl = new FormControl('', Validators.required);
  private readonly lastnameControl = new FormControl('', Validators.required);
  private readonly emailControl = new FormControl('', [Validators.required, Validators.email]);
  private readonly telephoneControl = new FormControl('');
  private readonly companyNameControl = new FormControl('', Validators.required);

  constructor(private readonly formBuilder: FormBuilder) {
    this.clientForm = this.formBuilder.group({
      firstname: this.firstnameControl,
      lastname: this.lastnameControl,
      email: this.emailControl,
      telephoneNumber: this.telephoneControl,
      companyName: this.companyNameControl
    });
  }

  /**
   * Handles form submission
   */
  onSubmit(): void {
    if (this.clientForm.valid) {
      this.saveClient.emit(this.buildClientFromForm());
    }
  }

  /**
   * Creates a Client object from form values
   */
  private buildClientFromForm(): Client {
    const formValue = this.clientForm.value;
    return {
      firstname: formValue.firstname,
      lastname: formValue.lastname,
      email: formValue.email,
      telephoneNumber: formValue.telephoneNumber,
      companyName: formValue.companyName
    };
  }
}