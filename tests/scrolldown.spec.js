


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Footer from "../POM/Footer.page"
import { FrameHandling } from "../utils/handlingFrame";

test("scroll up without arrow testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;");

    const FooterPage=new Footer(page);

   // await page.getByRole("heading",{name:"Subscription"}).scrollIntoViewIfNeeded();
   await page.evaluate(()=>{
      window.scrollTo(0,document.body.scrollHeight);
   })
    await expect(await page.getByRole("heading",{name:"Subscription"})).toBeVisible();
    //await page.mouse.wheel(0,-10000)'
    await page.evaluate(()=>{
        window.scrollTo(0,0)
    })
    await expect(await page.getByText("Full-Fledged practice website for Automation Engineers").first()).toBeInViewport();


})