



import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import { FrameHandling } from "../utils/handlingFrame";
 
test("recommended product adding to cart",async({page})=>{
    const Homepage=new Home(page);
     

    await page.goto('http://automationexercise.com') ;
      FrameHandling(page);
    await expect(await Homepage.HomeLink).toHaveAttribute("style","color: orange;");

    const ProductsPage=new Products(page);

    await ProductsPage.recommendedContainer.getByText("Add to cart").first().click();

    await ProductsPage.viewCart.click();

    await expect(await page.getByText("Blue Top")).toBeVisible();


})