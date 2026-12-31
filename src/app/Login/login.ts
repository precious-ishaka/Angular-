import { Component, NgModule, OnInit } from "@angular/core";
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule } from "@angular/forms";
import { User } from "./user";
import { CommonModule } from "@angular/common";

@Component({
    selector:"login",
    imports:[FormsModule, CommonModule, ReactiveFormsModule],
    templateUrl:"./login.html"
})
export class LoginCom{
    userObj:User={}

    rForm:FormGroup;

    constructor(){
        this.rForm = new FormGroup({
            fname: new FormControl(""),
            lname:new FormControl(""),
            email:new FormControl(""),
            password: new FormControl("")
        })
    }


    onSubmit(){
console.log(this.rForm.value);

    }
    
}

