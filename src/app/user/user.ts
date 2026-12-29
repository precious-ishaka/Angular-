import { Component } from "@angular/core";


import { CommonModule } from "@angular/common";




@Component({
    selector:"user",
    imports:[CommonModule],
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