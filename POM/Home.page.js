


class Home{
    constructor(page){
        this.page=page;
        this.HomeLink= page.getByRole("link",{name:" Home"});
        this.logoutButton=page.getByRole("link",{name:"Logout"});
        this.signupButton=page.getByRole("link",{name:" Signup / Login"});
        this.deleteAccountButton=page.getByRole("link",{name:" Delete Account"}) 
        this.contactUs=page.getByRole("link",{name:" Contact us"});
        this.testCases=page.getByRole("link",{name:" Test Cases"});
        this.products=page.getByRole("link",{name:"Products"});
        this.cart=page.getByRole("link",{name:" Cart" ,exact:true});


        this.womenLink=page.getByRole("link",{name:'Women'});
        this.title=page.locator('h2[class="title text-center"]');
        this.menLink=page.getByRole("link",{name:"Men"})

        this.brandPolo=page.getByRole("link",{name:"Polo"})
        this.brandHandM=page.getByRole("link",{name:"H&M"});

        this.scrollUp=page.locator("#scrollUp");
        
       
    }

    async deleteAccount(){
        await this.deleteAccountButton.click();
    }
}

export default Home;