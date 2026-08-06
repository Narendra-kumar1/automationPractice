





import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import ProductDetail from "../POM/ProductDetail.page";
import { FrameHandling } from "../utils/handlingFrame";
test("product recview testing",async({page})=>{
    await page.goto("https://automationexercise.com/");
      FrameHandling(page);
    
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")

    await HomePage.products.click();
    await expect(page).toHaveURL("https://automationexercise.com/products");
    await expect(await page.locator(".features_items")).toBeVisible();

    const ProductsPage=new Products(page);
    await ProductsPage.product.first().getByRole("link",{name:"View Product"}).click();
    
    const ProductDetailPage=new ProductDetail(page);
    await ProductDetailPage.giveReview("narendra","nani@gmail.com","this is the review of this product");
    await expect(await page.getByText("Thank you for your review.")).toBeVisible();

})