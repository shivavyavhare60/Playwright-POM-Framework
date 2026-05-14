exports.LoginPage = //this line it allows to import in another class
class LoginPage{
    
    constructor(page){
        this.page = page;
        this.UserId = '//input[@placeholder="User Id"]';
        this.password = '//input[@placeholder="Password"]';
        this.LoginButton = '//button[@type="submit"]';

    }
    async gotoLoginPage(){
        await this.page.goto('http://192.168.241.2:8989/finco001AgentWeb/login');
    }
    async Login(username , password){
        await this.page.locator(this.UserId).fill(username);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.LoginButton).click();
        
        // await this.fill();
    }
}