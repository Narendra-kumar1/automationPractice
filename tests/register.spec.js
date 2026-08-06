import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Signup from "../POM/Signup.page";
import { getUserData } from "../utils/userData";
import createLogin from "../utils/createLogin";
import { FrameHandling } from "../utils/handlingFrame";
test("register a user",async({page})=>{
    const data=getUserData();
   // await createLogin(data);
    const Homepage=new Home(page);
    const SignupPage=new Signup(page);

    await page.goto('http://automationexercise.com') ;
      FrameHandling(page);
    await expect(await Homepage.HomeLink).toHaveAttribute("style","color: orange;")

    await Homepage.signupButton.click();
    await expect(await page.getByText("New User Signup!")).toBeVisible();
    
    
    await SignupPage.newUser(data.name,data.email);
    await expect(page.getByRole("heading",{name:"Enter Account Information"})).toBeVisible();
    await SignupPage.singupFunctionality(data);
 

    await expect(page.getByText("ACCOUNT CREATED!")).toBeVisible();
    await SignupPage.continue.click();
    await expect(await page.getByText(`Logged in as ${data.name}`)).toBeVisible();
  
    await Homepage.deleteAccount();
    await expect(page.getByText("Account Deleted!")).toBeVisible();

})