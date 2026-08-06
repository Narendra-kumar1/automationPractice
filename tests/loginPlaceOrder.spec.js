

// import {test,expect} from "@playwright/test"
import {test,expect} from "../Fixtures/createUser"
import Home from "../POM/Home.page";
import Signup from "../POM/Signup.page";
// import data from "../test-data/user.json"
import Products from "../POM/Products.page";
import Cart from "../POM/Cart.page";
import { FrameHandling } from "../utils/handlingFrame";
test("login and place order",async({page,CreateUser})=>{
    const HomePage=new Home(page);
     
    const data=CreateUser;
    await page.goto('http://automationexercise.com');
      FrameHandling(page);
    await expect(await HomePage.HomeLink).toBeVisible();

    await HomePage.signupButton.click();
    await expect(await page.getByText("Login to your account")).toBeVisible();

    const SignupPage=new Signup(page);

    await SignupPage.loginFunctionality(data.email,data.password);
    await page.getByText(`Logged in as ${data.name}`)
    
    
    const ProductsPage=new Products(page);

    await ProductsPage.product.first().hover();
    await ProductsPage.product.first().getByText("Add to cart").last().click();
    await ProductsPage.continueShopping.click();

    await HomePage.cart.click();
    
    const CartPage=new Cart(page);
    await CartPage.proceedCheckout.click();

    await expect(await CartPage.address.first()).toContainText(`${data.city} ${data.state}`);

    await CartPage.comment.fill("order it");
    await CartPage.placeOrder.click();

    await CartPage.cardDetails("narendra","1234 5678 0987","345","04","2027");

  
    await  expect(page.getByText("Order Placed!")).toBeVisible();
    await HomePage.deleteAccount();
    await expect(page.getByText("Account Deleted!")).toBeVisible();



})