

//import {test,expect} from "@playwright/test"
import {test,expect} from "../Fixtures/createUser"
import Home from "../POM/Home.page";
import Signup from "../POM/Signup.page";
import { FrameHandling } from "../utils/handlingFrame";
//import data from "../test-data/user.json"

test("register a user",async({page,CreateUser})=>{
    const data=CreateUser;
   
    const Homepage=new Home(page);
    const SignupPage=new Signup(page);

    await page.goto('http://automationexercise.com') ;

      FrameHandling(page);
    await expect(await Homepage.HomeLink).toHaveAttribute("style","color: orange;")

    await Homepage.signupButton.click();
    await expect(await page.getByText("New User Signup!")).toBeVisible();

    await SignupPage.newUser(data.name+1,data.email);
    
    await expect(await  page.getByText("Email Address already exist!")).toBeVisible()
})