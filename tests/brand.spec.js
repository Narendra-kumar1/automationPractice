



import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import { FrameHandling } from "../utils/handlingFrame";

test("brand testing",async({page})=>{

    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;");

    await HomePage.brandPolo.click();
    await   expect(HomePage.title).toContainText("Polo Products");

    await HomePage.brandHandM.click();
    await  expect(HomePage.title).toContainText("H&M Products");


})
