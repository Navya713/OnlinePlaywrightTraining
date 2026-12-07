interface Browser{
    open() : void;

}

class Chrome implements Browser{
    open(): void {
        console.log("opening chrome browser");
    }
}

class Firefox implements Browser{
    open(): void {
        console.log("opening FF browser");
    }
}
let browser = new Chrome();
browser.open();

let browser2 = new Firefox();
browser2.open();