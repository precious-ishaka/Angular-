import { Component } from "@angular/core";
import { DataComponent } from "../Data/data";
import { FormsModule } from "@angular/forms";



@Component({
    selector:"user",
    imports:[DataComponent, FormsModule],
    templateUrl:"./user.html"
})
export class userComponent{
    
    random = ""
    onSave(){
        
    }
}