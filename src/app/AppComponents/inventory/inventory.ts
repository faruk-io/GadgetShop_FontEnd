import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DialogBox } from '../dialog-box/dialog-box';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [FormsModule, NgFor, CommonModule, HttpClientModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory {
  httpClient = inject(HttpClient);
  productIdToDelete: number = 0;
  private modalService = inject(NgbModal);
  inventoryData = {
    productId: '',
    productName: '',
    availableQty: 0,
    reorderPoint: 0,
  };

  disableProductIdInput = false;
  inventoryDetails: any;
  //inventoryDetails: any[] = [];

  ngOnInit() {
    this.getInventoryDetails();
  }
  getInventoryDetails() {
    let apiUrl = 'https://localhost:44396/api/Inventory';

    this.httpClient.get(apiUrl).subscribe((data) => {
      this.inventoryDetails = data;
      console.log(this.inventoryDetails);
    });
    this.inventoryData = {
      productId: '',
      productName: '',
      availableQty: 0,
      reorderPoint: 0,
    };
    this.disableProductIdInput = false;
  }

  onSubmit(): void {
    let apiUrl = 'https://localhost:44396/api/Inventory';

    let httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'my-auth-token',
        'Content-Type': 'application/json',
      }),
    };

    if (this.disableProductIdInput) {
      this.httpClient.put(apiUrl, this.inventoryData, httpOptions).subscribe({
        next: (v) => console.log(v),
        error: (e) => console.error(e),
        complete: () => {
          alert('Inventory Form submitted successfully! :' + JSON.stringify(this.inventoryData));
          this.getInventoryDetails();
        },
      });
    } else {
      this.httpClient.post(apiUrl, this.inventoryData, httpOptions).subscribe({
        next: (v) => console.log(v),
        error: (e) => console.error(e),
        complete: () => {
          alert('Inventory Form submitted successfully! :' + JSON.stringify(this.inventoryData));
          this.getInventoryDetails();
        },
      });
    }
  }

  openConfirmDialog(productId: number) {
    this.productIdToDelete = productId;
    console.log(this.productIdToDelete);
    this.modalService
      .open(DialogBox)
      .result.then((data) => {
        console.log(data);
        if (data.event == 'confirm') {
          this.deleteInventory();
        }
      })
      .catch(() => {});
  }
  deleteInventory(): void {
    let apiUrl = 'https://localhost:44396/api/Inventory?productId=' + this.productIdToDelete;
    this.httpClient.delete(apiUrl).subscribe((data) => {
      this.getInventoryDetails();
    });
  }
  populateFormForEdit(inventory: any) {
    this.inventoryData.productId = inventory.ProductId;
    this.inventoryData.productName = inventory.ProductName;
    this.inventoryData.availableQty = inventory.AvailableQty;
    this.inventoryData.reorderPoint = inventory.ReOrderPoint;

    this.disableProductIdInput = true;
  }
}
