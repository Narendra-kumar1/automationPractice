

// import {test,expect} from "@playwright/test"
import {test,expect} from "../Fixtures/createUser"
import Signup from "../POM/Signup.page";
// import data from "../test-data/user.json"
import Home from "../POM/Home.page";
import { FrameHandling } from "../utils/handlingFrame";
test("invalid login",async({page,LoginCred})=>{
    const data=LoginCred;
    await page.goto( 'http://automationexercise.com');
      FrameHandling(page);
    const SignupPage=new Signup(page);
    const Homepage=new Home(page);
    await Homepage.signupButton.click();
    await SignupPage.loginFunctionality(data.email,data.password+123)
    await expect(await page.getByText("Your email or password is incorrect!")).toBeVisible();

})