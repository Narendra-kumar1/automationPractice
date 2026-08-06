


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import { FrameHandling } from "../utils/handlingFrame";
test("product testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")

    await HomePage.products.click();
    await expect(page).toHaveURL("https://automationexercise.com/products");
    
    await expect(await page.locator(".features_items")).toBeVisible();

    const ProductsPage=new Products(page);
    await ProductsPage.product.first().getByRole("link",{name:"View Product"}).click();

    await expect(page.getByText("Blue Top")).toBeVisible();
    await expect(page.getByText("Category: Women > Tops")).toBeVisible();
    await expect(page.getByText("Rs. 500")).toBeVisible();
    await expect(page.getByText(" In Stock")).toBeVisible();
    await expect(page.getByText(" New")).toBeVisible();
    await expect(page.getByText("Polo").first()).toBeVisible();



})