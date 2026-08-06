


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Footer from "../POM/Footer.page"
import { FrameHandling } from "../utils/handlingFrame";

test("scroll testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;");

    const FooterPage=new Footer(page);

    await FooterPage.subEmail.scrollIntoViewIfNeeded();
    await expect(await FooterPage.subEmail).toBeVisible();
    await HomePage.scrollUp.click();
    await expect(await page.getByText("Full-Fledged practice website for Automation Engineers").first()).toBeInViewport();


})