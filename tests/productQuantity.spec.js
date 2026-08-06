


import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import ProductDetail from "../POM/ProductDetail.page";
import Cart from "../POM/Cart.page";
import { FrameHandling } from "../utils/handlingFrame";
test("verifying product quantity",async({page})=>{

    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")

    const ProductsPage=new Products(page);
    await ProductsPage.viewProduct.first().click();
    await expect(page).toHaveURL("https://automationexercise.com/product_details/1");

    const ProductDetailPage=new ProductDetail(page);
    await ProductDetailPage.quantity.fill("4");
    await ProductDetailPage.addToCart.click();
     
    await ProductDetailPage.viewCart.click();
    
    const CartPage=new Cart(page);

    await expect(CartPage.quantity).toHaveText('4');

})
