import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject, Input, input } from '@angular/core';
import { NgModel, FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-customer-dialog-box',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './customer-dialog-box.html',
  styleUrl: './customer-dialog-box.css',
})
export class CustomerDialogBox {

  @Input() private customer: any;
  btnText: string = "Add";
  disableCustomerIdInput = false;

  httpClient = inject(HttpClient);

  modal = inject(NgbActiveModal);

  customerDetails = {
    customerId: '',
    firstName: '',
    lastName: '',
    registrationDate: '',
    phone: '',
    email: '',
  };

  onSubmit() {
    let apiUrl = 'https://localhost:44396/api/Customer';

    let httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'my-auth-token',
        'Content-Type': 'application/json',
      }),
    };
    if(this.disableCustomerIdInput==true){
      this.httpClient.put(apiUrl, this.customerDetails, httpOptions).subscribe({
      next: (v) => console.log(v),
      error: (e) => console.log(e),
      complete: () => {
        alert('Customer details updated successfully!:' + JSON.stringify(this.customerDetails));

        this.modal.close({event:"Closed"});
      }
    })
    } else{

    this.httpClient.post(apiUrl, this.customerDetails, httpOptions).subscribe({
      next: (v) => console.log(v),
      error: (e) => console.log(e),
      complete: () => {
        alert('Customer details submitted successfully!:' + JSON.stringify(this.customerDetails));

        this.modal.close({event:"Closed"});
      }
    })
    
    }
  }
  ngOnInit(){
    if(this.customer!=null){
      this.customerDetails= this.customer;

      this.btnText="Update";
      this.disableCustomerIdInput=true;
      
    }
  }
}
