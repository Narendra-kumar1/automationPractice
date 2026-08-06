


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";

import { FrameHandling } from "../utils/handlingFrame";

test("add to cart testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")

    await HomePage.products.click();
    await expect(page).toHaveURL("https://automationexercise.com/products");
    await expect(await page.locator(".features_items")).toBeVisible();

    const ProductsPage=new Products(page);

    await ProductsPage.product.first().hover();
    await ProductsPage.product.first().getByText("Add to cart").last().click();
    await ProductsPage.continueShopping.click();


    await ProductsPage.product.nth(1).hover();
    await ProductsPage.product.nth(1).getByText("Add to cart").last().click();
    await ProductsPage.continueShopping.click();

    await HomePage.cart.first().click();


    await expect(page.locator(".cart_price p").first()).toHaveText("Rs. 500");
    await expect(page.locator(".cart_quantity button").first()).toHaveText("1");
    await expect(page.locator(".cart_total_price").first()).toHaveText("Rs. 500")

    await expect(page.locator(".cart_price p").last()).toHaveText("Rs. 400");
    await expect(page.locator(".cart_quantity button").last()).toHaveText("1");
    await expect(page.locator(".cart_total_price").last()).toHaveText("Rs. 400")     






    



})