


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import { FrameHandling } from "../utils/handlingFrame";
test("test case page testing",async({page})=>{
    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    const HomePage=new Home(page);
    await HomePage.testCases.first().click();
    await expect(page).toHaveURL("https://automationexercise.com/test_cases");
})