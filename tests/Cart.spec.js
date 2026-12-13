const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage');
const {InventoryPage}=require('../pages/InventoryPage');
const {CartPage}=require('../pages/CartPage');

let inventoryPage;

let cartPage;

test.beforeEach(async ({page})=>{
    inventoryPage=new InventoryPage(page);
    cartPage=new CartPage(page);
    await inventoryPage.goto();
});

test('add items to cart',async ({page})=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    expect(await inventoryPage.cartBadge).toHaveText('2');
});

test('remove items from cart',async ({page})=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.removeFromCart('sauce-labs-backpack');
    expect(await inventoryPage.cartBadge).toHaveText('1');
}); 

test('open cart and checkout',async ({page})=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart(); 
    expect(await cartPage.itemname.textContent()).toBe('Sauce Labs Backpack');
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
});

