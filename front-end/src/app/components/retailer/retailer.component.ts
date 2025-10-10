import {Component, OnInit} from '@angular/core';
import {ApiService} from "../../api.service";

@Component({
  selector: 'retailer',
  standalone: false,
  templateUrl: './retailer.component.html',
  styleUrl: './retailer.component.css'
})
export class RetailerComponent implements OnInit {

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.get().subscribe(resp =>{
      console.log('response', resp);
    })
  }
}
