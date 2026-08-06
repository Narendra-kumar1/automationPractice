

// import {test,expect} from "@playwright/test"
import {test,expect} from "../Fixtures/createUser"
import Home from "../POM/Home.page";
import Signup from "../POM/Signup.page";
// import data from "../test-data/user.json"
import { FrameHandling } from "../utils/handlingFrame";
test("logout testing",async({page,LoginCred})=>{
    const Homepage=new Home(page);
    const data=LoginCred;
     

    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    await expect(await Homepage.HomeLink).toBeVisible();
    await Homepage.signupButton.click();
    await expect(await page.getByText("Login to your account")).toBeVisible();

    const SignupPage=new Signup(page);

    await SignupPage.loginFunctionality(data.email,data.password);
    await page.getByText(`Logged in as ${data.name}`)
    
    await Homepage.logoutButton.click();
    await expect(page).toHaveURL("https://automationexercise.com/login");




})