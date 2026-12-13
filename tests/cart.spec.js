const {test,expect}=require('@playwright/test');
const {InventoryPage}=require('../pages/InventoryPage');
const {CartPage}=require('../pages/CartPage');

let inventoryPage;
let cartPage;

test.beforeEach(async ()=>{});

test.beforeEach(async ({page})=>{
    inventoryPage=new InventoryPage(page);
    cartPage=new CartPage(page);
    await inventoryPage.goto();
});

test('add two items updates the badge to 2',async ()=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
});

test('removing one of two items leaves the badge at 1',async ()=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.removeFromCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('added item appears on the cart page',async ()=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
});

test('checkout button opens the checkout form',async ({page})=>{
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
});