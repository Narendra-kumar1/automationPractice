




import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import Cart from "../POM/Cart.page";
import { FrameHandling } from "../utils/handlingFrame";


test("place order and register while checkout",async({page})=>{

    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;");

     const ProductsPage=new Products(page);

    await ProductsPage.product.first().hover();
    await ProductsPage.product.first().getByText("Add to cart").last().click();
    await ProductsPage.continueShopping.click();

     await HomePage.cart.click();
    
    const CartPage=new Cart(page);

    await CartPage.removeItemIcon.click();

    await expect(page.getByText("Cart is empty!")).toBeVisible();


})