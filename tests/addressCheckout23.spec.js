




import {test,expect} from "@playwright/test"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import Cart from "../POM/Cart.page";
import { getUserData } from "../utils/userData";
import Signup from "../POM/Signup.page";
import { FrameHandling } from "../utils/handlingFrame";

test("place order and register while checkout",async({page})=>{

    await page.goto('http://automationexercise.com');

      FrameHandling(page);
    const HomePage=new Home(page);
    await expect(await HomePage.HomeLink).toHaveAttribute("style","color: orange;")
    await HomePage.signupButton.click();

    const data=getUserData();

    const SignupPage=new Signup(page);
    await SignupPage.newUser(data.name,data.email);
    await SignupPage.singupFunctionality(data);

    await expect(page.getByText("ACCOUNT CREATED!")).toBeVisible();
    await SignupPage.continue.click();

    await expect(await  page.getByText(`Logged in as ${data.name}`)).toBeVisible();

    const ProductsPage=new Products(page);

    await ProductsPage.product.first().hover();
    await ProductsPage.product.first().getByText("Add to cart").last().click();
    await ProductsPage.continueShopping.click();

    await HomePage.cart.click();
    
    const CartPage=new Cart(page);
    await CartPage.proceedCheckout.click();
     

    await expect(await  CartPage.address.first()).toContainText(`${data.city} ${data.state}`);
    await expect(await  CartPage.address.last()).toContainText(`${data.city} ${data.state}`);

    
    await HomePage.deleteAccount();
    await expect(page.getByText("Account Deleted!")).toBeVisible();










})
