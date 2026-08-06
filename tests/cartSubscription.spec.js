



import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Footer from "../POM/Footer.page";
import { FrameHandling } from "../utils/handlingFrame";
test("register a user",async({page})=>{
   
    const HomePage=new Home(page);
    const FooterPage=new Footer(page);

    await page.goto('http://automationexercise.com') ;
      FrameHandling(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")
    await HomePage.cart.click();

    await FooterPage.subscription();
    await expect(await page.getByText("You have been successfully subscribed!")).toBeVisible();
    await page.pause()



})