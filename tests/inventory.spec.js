const {test,expect}=require('@playwright/test');
const {InventoryPage}=require('../pages/InventoryPage');

let inventoryPage;

test.beforeEach(async ({page})=>{
    inventoryPage=new InventoryPage(page);
    await inventoryPage.goto();
});

test.describe('Inventory Page',()=>{
    test('inventory page is displayed after login',async ()=>{
        await expect(inventoryPage.tittle).toHaveText('Products');
    });
});

test.describe('Sorting for Inventory Items',()=>{
    test('sort items by price low to high',async ()=>{
        await inventoryPage.sortby('lohi');
        const prices=await inventoryPage.getPrices();
        expect(prices).toEqual([...prices].sort((a,b)=>a-b));
    });

    test('sort items by price high to low',async ()=>{
        await inventoryPage.sortby('hilo');
        const prices=await inventoryPage.getPrices();
        expect(prices).toEqual([...prices].sort((a,b)=>b-a));
    });

    test('sort items by name A to Z',async ()=>{
        await inventoryPage.sortby('az');
        const names=await inventoryPage.getNames();
        expect(names).toEqual([...names].sort((a,b)=>a.localeCompare(b)));
    });

    test('sort items by name Z to A',async ()=>{
        await inventoryPage.sortby('za');
        const names=await inventoryPage.getNames();
        expect(names).toEqual([...names].sort((a,b)=>b.localeCompare(a)));
    });
});

test.describe('Cart',()=>{
    test('add one item shows badge 1',async ()=>{
        await inventoryPage.addToCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('add two items shows badge 2',async ()=>{
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.addToCart('sauce-labs-bike-light');
        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('remove an item hides the badge',async ()=>{
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.removeFromCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toBeHidden();
    });
});