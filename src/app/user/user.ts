import { Component } from "@angular/core";
import { DataComponent } from "../Data/data";

import { CommonModule } from "@angular/common";



@Component({
    selector:"user",
    imports:[DataComponent,CommonModule],
    templateUrl:"./user.html"
})
export class userComponent{
   employees:any[] = [{
    name: "Precious", number: 3, email: "kkfdjfjhcfj@gmail.com", dept: "DevOps"
   },
{
    name: "Gift", number: 9, email: "kkfdjfjhcfj@gmail.com", dept: "Testing"
   }]


   list:any[] = ["price", "division", "place", "time"]
}