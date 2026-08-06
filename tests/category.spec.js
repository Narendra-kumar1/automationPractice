



import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";

import { FrameHandling } from "../utils/handlingFrame";
test("category",async({page})=>{

    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;");

    await HomePage.womenLink.first().click();
    await page.getByRole("link",{name:'Tops '}).first().click();
    await expect(await  HomePage.title).toHaveText("Women - Tops Products");

    await HomePage.menLink.last().click();
    await page.getByRole("link",{name:'Tshirts  '}).click();
    await expect(await  HomePage.title).toHaveText("Men - Tshirts Products");

})
