



import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import ContactUs from "../POM/ContactUs.page";
import path from "path";
import { FrameHandling } from "../utils/handlingFrame";
test.fail("contact us testing",async({page})=>{
    page.on("dialog",async(dialog)=>{
        await dialog.accept();
    })
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    const Homepage=new Home(page);

    await Homepage.contactUs.click();
    await expect(await page.getByText("Get In Touch")).toBeVisible();

    const contactusPage=new ContactUs(page);
    await contactusPage.upload(path.join(__dirname,"../uploads/first.txt"));
     
    await expect(await page.getByText("Success! Your details have been submitted successfully").first()).toBeVisible();
    await Homepage.HomeLink.first().click();

    await expect(page).toHaveURL("https://automationexercise.com/");
});


