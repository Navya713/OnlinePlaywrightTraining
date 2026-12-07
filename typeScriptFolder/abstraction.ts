class LoginPage{
    private enterUserName(){
        console.log("UN Entered")
    }

    private enterPassword(){
        console.log("PSWD Entered")
    }

    private clickLoginBtn(){
        console.log("loginbtn Entered")
    }


    login(){
        this.enterUserName();
        this.enterPassword();
        this.clickLoginBtn();
    }
}

let loginPage = new LoginPage();
loginPage.login();