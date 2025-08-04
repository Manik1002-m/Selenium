//Navigation Commands
// const { Builder, Browser, By, Key, until } = require('selenium-webdriver')

// (async function example() {
//   let driver = await new Builder().forBrowser(Browser.CHROME).build();
//   try {
//     await driver.navigate().to('https://www.google.com/ncr');
//     await driver.navigate().back();
//     await driver.navigate().forward();
//     await driver.sleep(5000);
//   } finally {
//     await driver.quit()
//   }
// })()





//Window Size Commands
// const { Builder, Browser, By, Key, until } = require('selenium-webdriver')

// (async function example() {
//   let driver = await new Builder().forBrowser(Browser.CHROME).build();
//   try {
//     await driver.navigate().to('https://www.google.com/ncr');
//     await driver.manage().window().fullscreen()
//     await driver.manage().window().minimize()

//     await driver.sleep(3000);
//   } finally {
//     await driver.quit()
//   }
// })()





//Script Execution
// const{Builder, Browser, By, Key, until} = require('selenium-webdriver');

// (async function example(){
//     let driver = await new Builder().forBrowser(Browser.CHROME).build();
//     try{
//     await driver.navigate().to('https://www.google.com/ncr');
//     await driver.executeScript('document.querySelector('-').scrollIntoView()')

//     await driver.sleep(2000);
//     } finally{
//         await driver.quit();
//     }
// })






///Move to Element
// const{Builder, Browser, By, Key, until} = require('selenium-webdriver');

// (async function example(){
//     let driver = await new Builder().forBrowser(Browser.CHROME).build();
//     try{
//     await driver.navigate().to('https://www.google.com/ncr');
//     const ele = await driver.findElement(By.css('-'))
//     driver.actions().move({origin:ele}).perform();

//     await driver.sleep(2000);
//     } finally{
//         await driver.quit();
//     }
// })






//Peform Drag and Drop
// const{Builder, Browser, By, Key, until} = require('selenium-webdriver');

// (async function example(){
//     let driver = await new Builder().forBrowser(Browser.CHROME).build();
//     try{
    
//         await driver.get('-');
//         const srcEle = await driver.findElement(By.id('-'));
//         const targetEle = await driver.findElement(By.id('-'));
//         await driver.actions({async:true}).dragAndDrop(srcEle,targetEle).perform();

//     } finally{
//         await driver.quit();
//     }
// })





// Perform right Click
// const{Builder, Browser, By, Key, until} = require('selenium-webdriver');

// (async function example(){
//     let driver = await new Builder().forBrowser(Browser.CHROME).build();
//     try{
    
//         await driver.get('-');
//         const ele = await driver.findElement(By.id('-'));
//         await driver.actions().contextClick(ele).perform();
//         await driver.actions().doubleClick(ele).perform();
//     } finally{
//         await driver.quit();
//     }
// })