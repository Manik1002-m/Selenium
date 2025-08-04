//Implicit wait
// const {Builder, Browser, By, Button, Key, until} = require('selenium-webdriver');
// const { describe, it, afterEach } = require('mocha');

// describe('timeouts',function(){
//     this.timeout(0)
//     let driver;
//     it('implicit wait', async function(){

//     driver = await new Builder().forBrowser(Browser.CHROME).build();
//     await driver.get("https://www.amazon.in");
//     await driver.manage().setTimeouts({ implicit: 10000 });
//     })

//     this.afterEach(async function(){

//         await driver.quit()
//     })
// })








//Explicit wait
// const { Builder, Browser, By, until } = require('selenium-webdriver');
// const { describe, it, afterEach } = require('mocha');

// describe('explicit wait', function () {
//     this.timeout(0);
//     let driver;

//     it('wait for element to appear', async function () {
//         driver = await new Builder().forBrowser(Browser.CHROME).build();
//         await driver.get("https://www.amazon.in");
//         let searchBox = await driver.wait(until.elementLocated(By.id("twotabsearchtextbox")), 10000);
//         await searchBox.sendKeys("headphones");
//     });

//     afterEach(async function () {
//         await driver.quit();
//     });
// });






