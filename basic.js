// Implicit Wait
driver.manage().setTimeouts({ implicit: 1000});



//Explicit Wait
// import { Builder, By, until } from 'selenium-webdriver';

// let driver = await new Builder().forBrowser('chrome').build();
// let element = await driver.wait(until.elementLocated(By.id('elementID')), 10000);



//Locators in Selenium
driver.findElement(By.id("username"));
driver.findElement(By.name("email"));
driver.findElement(By.className("form-control"));
driver.findElement(By.css('input[type="text"]'));
driver.findElement(By.xpath('//button[text()="Submit"]'));



//Synchronisation Handling
// await driver.wait(until.elementIsVisible(driver.findElement(By.id("submit"))), 5000);



//Webdriver Initialisation
// import { Builder } from 'selenium-webdriver';
// let driver = new Builder().forBrowser('chrome').build();





//Dropdown
// let dropdown = await driver.findElement(By.id("dropdown"));
// await dropdown.findElement(By.css("option[value='option1']")).click();





//Multiselect
// let select = await driver.findElement(By.id("multiSelect"));
// await select.findElement(By.css("option[value='1']")).click();
// await select.findElement(By.css("option[value='2']")).click();






//Switch to Window/Frame
// let handles = await driver.getAllWindowHandles();
// await driver.switchTo().window(handles[1]);

// await driver.switchTo().frame(driver.findElement(By.name("frameName")));
// await driver.switchTo().defaultContent();
