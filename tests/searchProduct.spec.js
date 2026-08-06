


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import { FrameHandling } from "../utils/handlingFrame";
test("search product testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")

    await HomePage.products.click();
    await expect(page).toHaveURL("https://automationexercise.com/products");
    await expect(await page.locator(".features_items")).toBeVisible();

    const ProductsPage=new Products(page);
    await ProductsPage.search.fill("Jeans");
    await ProductsPage.icon.click();

    await expect(page.locator(".single-products").first()).toBeVisible();
    const arr=await page.locator(".single-products").all();//6


    const count=await page.locator(".single-products").filter({hasText:"Jeans"}).count();//5
    console.log(arr.length,count)
    await page.pause();
     
    await expect(arr).toHaveLength(count);



    



})