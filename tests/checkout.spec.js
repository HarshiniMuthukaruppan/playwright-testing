const {test,expect}=require('@playwright/test');
const {InventoryPage}=require('../pages/InventoryPage');
const {CartPage}=require('../pages/CartPage');
const {CheckoutPage}=require('../pages/CheckoutPage');

let inventoryPage;
let cartPage;
let checkoutPage;

// Every test starts logged in (saved session), with one item in the cart,
// on the checkout form (step one).
test.beforeEach(async ({page})=>{
    inventoryPage=new InventoryPage(page);
    cartPage=new CartPage(page);
    checkoutPage=new CheckoutPage(page);
    await inventoryPage.goto();
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
});

test.describe('Checkout - positive',()=>{
    test('CO01 complete checkout successfully',async ()=>{
        await checkoutPage.fillDetails('Harshini','M','600001');
        await checkoutPage.continueToOverview();
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });

    test('CO02 overview page shows the selected item',async ({page})=>{
        await checkoutPage.fillDetails('Harshini','M','600001');
        await checkoutPage.continueToOverview();
        await expect(page).toHaveURL(/checkout-step-two\.html/);
        await expect(checkoutPage.itemNames).toHaveText('Sauce Labs Backpack');
    });

    test('CO03 cancel returns to the cart',async ({page})=>{
        await checkoutPage.cancel();
        await expect(page).toHaveURL(/cart\.html/);
    });
});

const missingFields=[
    { id:'CO04', first:'',         last:'M',  zip:'600001', error:'First Name is required' },
    { id:'CO05', first:'Harshini', last:'',   zip:'600001', error:'Last Name is required' },
    { id:'CO06', first:'Harshini', last:'M',  zip:'',       error:'Postal Code is required' },
];

test.describe('Checkout - negative',()=>{
    for (const c of missingFields){
        test(`${c.id} fails with: ${c.error}`,async ({page})=>{
            await checkoutPage.fillDetails(c.first,c.last,c.zip);
            await checkoutPage.continueToOverview();
            await expect(checkoutPage.error).toContainText(c.error);
            await expect(page).toHaveURL(/checkout-step-one\.html/);
        });
    }
});