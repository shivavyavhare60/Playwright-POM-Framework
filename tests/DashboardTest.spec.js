// import { test, expect } from '@playwright/test';
// import { LoginPage } from '../Pages/LoginPage';
// import { Homepage } from '../Pages/HomePage';

// const testData = require('../testData/LoginData.json');

// testData.forEach((data) => {
// test('Verify DashBorad' ,async({page})=>{
//     const login = new LoginPage(page);

//         await login.gotoLoginPage();

//     await login.Login(
//             data.username,
//             data.password
//         );


//     const home = new Homepage(page);
//     await home.checkAccType("Loans  Transaction");
//     await page.waitForTimeout(3000);

//     const label =  await page.getByText('Pending', { exact: true }).innerText();
//     console.log("lable is displaed as "+label )
// })
// });

import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { Homepage } from '../Pages/HomePage';
// import { Homepage } from '../testData/LoginData.json';

// ✅ Import JSON Data
const testData = require('../testData/LoginData.json');

// ✅ Data Driven Tests
testData.forEach((data) => {

    test(`Verify Dashboard for ${data.username}`, async ({ page }) => {

        const login = new LoginPage(page);

        await login.gotoLoginPage();

        // ✅ Data from JSON
        await login.Login(
            data.username,
            data.password
        );

        const home = new Homepage(page);
    await home.checkAccType("Loans  Transaction");
    await page.waitForTimeout(3000);

    const label =  await page.getByText('Pending', { exact: true }).innerText();
    console.log("lable is displaed as "+label )

    });

});