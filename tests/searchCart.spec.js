




// import {test,expect} from "@playwright/test"
import {test,expect} from "../Fixtures/createUser"
import Home from "../POM/Home.page";
import Products from "../POM/Products.page";
import Cart from "../POM/Cart.page";
import Signup from "../POM/Signup.page";
// import data from "../test-data/user.json"
import { FrameHandling } from "../utils/handlingFrame";
test("product testing and searching",async({page,LoginCred})=>{

   const data=LoginCred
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
    const arr=await page.locator(".single-products").all();
    const count=await page.locator(".single-products").filter({hasText:"Jeans"}).count();
     
    await expect(arr).toHaveLength(count);

   const productsAll= await ProductsPage.product.all();
   //console.log(productsAll)
   for(let product of productsAll){
    //console.log(product)
      await product.hover();
      await  product.getByText("Add to cart").last().click();
      await  ProductsPage.continueShopping.click();
   }

   await HomePage.cart.click();

   const CartPage=new Cart(page);

   let list=await CartPage.productsList.all()
   await expect(list).toHaveLength(count);

   const SignupPage=new Signup(page);
   await HomePage.signupButton.click();
   await SignupPage.loginFunctionality(data.email,data.password);
   await HomePage.cart.click();

   list=await CartPage.productsList.all();
   await expect(list).toHaveLength(count);

})