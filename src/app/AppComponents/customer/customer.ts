import { Component, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CustomerDialogBox } from '../customer-dialog-box/customer-dialog-box';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogBox } from '../dialog-box/dialog-box';


@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {
  private modalService = inject(NgbModal);

  httpClient= inject(HttpClient);
  customerDetails:any;

  openCustomerDialog(){
    this.modalService.open(CustomerDialogBox).result.then(data=>{
      if(data.event==="Closed"){
        this.getCustomerDetails();
      }
    });

  }

  ngOnInit(){
    this.getCustomerDetails();

  }
  getCustomerDetails(){
     let apiUrl ="https://localhost:44396/api/Customer";
        this.httpClient.get(apiUrl).subscribe(result=>{
        this.customerDetails=result;
        console.log(this.customerDetails);
      })
  }
  openConfirmDialog(customerId: any){
    this.modalService.open(DialogBox).result.then(data => {
        console.log(data);
        if (data.event == 'confirm') {
          this.deleteCustomerDetails(customerId);
        }
      });
  }
  deleteCustomerDetails(customerId: any){
    let apiUrl ="https://localhost:44396/api/Customer?customerId=";
       this.httpClient.delete(apiUrl+customerId).subscribe(result=>{
       alert("Customer deleted successfully!");
       this.getCustomerDetails();
     })

  }

  openEditDialogBox(customer: any){
    const modalReference= this.modalService.open(CustomerDialogBox);
    modalReference.componentInstance.customer= {
      customerId: customer.CustomerId,
      firstName: customer.FirstName,
      lastName: customer.LastName,
      registrationDate: customer.RegistrationDate,
      phone: customer.Phone,
      email: customer.Email
    };
    modalReference.result.then(data=>{
      if(data.event==="Closed"){
        this.getCustomerDetails();
      }
    });

  }

}
