exports.Homepage =
class Homepage{

    constructor(page){
        this.page = page;
        this.accType = '//div[@class="card-body"]//button';
    }

    async checkAccType(accType){
       const accTypeList = await this.page.$$(this.accType)

       for(const account of accTypeList){
          if(accType== await account.textContent()){
            await account.click();
          }
       }
    }

}