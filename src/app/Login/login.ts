import { Component, NgModule } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { User } from "./user";
import { CommonModule } from "@angular/common";

@Component({
    selector:"login",
    imports:[FormsModule, CommonModule],
    templateUrl:"./login.html"
})
export class LoginCom{
    userObj:User={}

    onSubmit(userForm:NgForm){
        console.log(userForm.value);
         
    }
}

