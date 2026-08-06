

import {test as base,expect} from "@playwright/test"
import { getUserData } from "../utils/userData"
import Home from "../POM/Home.page";
import Signup from "../POM/Signup.page";
import { create } from "node:domain";

 const test=base.extend({
    CreateUser:async({page,request},use)=>{
       // await page.goto("https://automationexercise.com/login");
        const data1=getUserData();
        // const HomePage=new Home(page);

        // const SignupPage=new Signup(page);
        // await SignupPage.newUser(data.name,data.email);
        // await SignupPage.singupFunctionality(data);
        // await SignupPage.continue.click();
        // await HomePage.logoutButton.click();
       // console.log(data1);
        const response=await request.post("https://automationexercise.com/api/createAccount",{form:{
             name:data1.name,
             email:data1.email, 
             password:data1.password, 
             title :"Mr", 
             birth_date:data1.days, 
             birth_month:data1.months, 
             birth_year:data1.year, 
             firstname:data1.firstName, 
             lastname:data1.lastName, 
             company:data1.company, 
             address1:data1.address, 
             address2:data1.address2, 
             country:data1.country, 
             zipcode:data1.zipcode, 
             state:data1.state, 
             city:data1.city, 
             mobile_number:data1.mobileNumber
            }
        });
        //console.log(await response.json())
        await use(data1);
       
        
    },
    LoginCred:async({page,CreateUser},use)=>{
        const cred={email:CreateUser.email,password:CreateUser.password}
        await use(cred);
    }
})


export {test,expect};
