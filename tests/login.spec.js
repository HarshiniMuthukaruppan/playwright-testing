const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage');
const {InventoryPage}=require('../pages/InventoryPage');

// Login tests must start logged out
test.use({ storageState: { cookies: [], origins: [] } });

let loginPage;
let inventoryPage;

test.beforeEach(async ({page})=>{
    loginPage=new LoginPage(page);
    inventoryPage=new InventoryPage(page);
    await loginPage.goto();
});

test('TC01 Login with valid credentials',async ({page})=>{
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.tittle).toHaveText('Products');
});

test('TC02 Locked out user cannot log in',async ()=>{
    await loginPage.login('locked_out_user','secret_sauce');
    await expect(loginPage.error).toContainText('locked out');
});

const invalidLogins=[
    { id:'TC03', user:'standard_user', pass:'wrong_password', error:'do not match' },
    { id:'TC04', user:'wrong_username', pass:'secret_sauce', error:'do not match' },
    { id:'TC05', user:'', pass:'secret_sauce', error:'Username is required' },
    { id:'TC06', user:'standard_user', pass:'', error:'Password is required' },
    { id:'TC08', user:'STANDARD_USER', pass:'secret_sauce', error:'do not match' },
];

test.describe('Login with invalid credentials',()=>{
    for (const c of invalidLogins){
        test(`${c.id} fails with: ${c.error}`,async ()=>{
            await loginPage.login(c.user,c.pass);
            await expect(loginPage.error).toContainText(c.error);
        });
    }
});