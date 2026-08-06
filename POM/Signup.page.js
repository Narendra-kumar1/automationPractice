
class Signup{
    constructor(page){
        this.page=page;
        this.loginEmail=page.getByTestId("login-email");
        this.loginPassword=page.getByTestId("login-password");
        this.loginButton=page.getByTestId("login-button");
        this.name=page.getByPlaceholder('Name');
        this.email=page.locator(".signup-form").getByPlaceholder("Email Address");
        this.singupButton=page.getByRole("button",{name:"Signup"});
        this.gender= page.locator("#id_gender1") 
        this.password= page.getByTestId("password") 
        this.days= page.getByTestId("days") 
        this.months= page.getByTestId("months") 
        this.year= page.getByTestId("years") 
        this.newsLetter= page.locator("#newsletter") 
        this.optin= page.locator("#optin") 
        this.firstName= page.getByTestId("first_name") 
        this.lastName= page.getByTestId("last_name") 
        this.company= page.getByTestId("company") 
        this.address= page.getByTestId("address") 
        this.address2= page.getByTestId("address2") 
        this.country= page.getByTestId("country") 
        this.state= page.getByTestId("state")
        this.city= page.getByTestId("city") 
        this.zipcode= page.getByTestId("zipcode")
        this.mobileNumber= page.getByTestId("mobile_number") 
        this.create= page.getByTestId("create-account");

        this.continue=page.getByTestId("continue-button");
    }

    async loginFunctionality(email,password){
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
    }
    async newUser(name,email){
            await this.name.fill(name);
            await this.email.fill(email);
            await this.singupButton.click();
    }

    async singupFunctionality({password,days,months,year,firstName,lastName,company,address,address2,country,city,state,zipcode,mobileNumber}){
              await this.gender.check();
              await this.password.fill(password);
              await this.days.selectOption(days);
              await this.months.selectOption(months);
              await this.year.selectOption(year);
              await this.newsLetter.check();
              await this.optin.check();
              await this.firstName.fill(firstName);
              await this.lastName.fill(lastName);
              await this.company.fill(company);
              await this.address.fill(address);
              await this.address2.fill(address2);
              await this.country.selectOption(country);
              await this.state.fill(state);
              await this.city.fill(city);
              await this.zipcode.fill(zipcode);
              await this.mobileNumber.fill(mobileNumber);
              await this.create.click();
            
              
              
    }
}

export default Signup;