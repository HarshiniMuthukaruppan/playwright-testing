class InventoryPage {
    constructor(page){
        this.page=page;
        this.tittle=page.getByTestId('title');
        this.sortSelect=page.getByTestId('product-sort-container');
        this.names=page.getByTestId('inventory-item-name');
        this.price=page.getByTestId('inventory-item-price');
        this.shoppingCart=page.getByTestId('shopping-cart-link');
        this.cartBadge=page.getByTestId('shopping-cart-badge');
    }

    async goto(){
        await this.page.goto('/inventory.html');
    }

    async sortby(option){
        await this.sortSelect.selectOption(option);
    }

    async addToCart(item){
        await this.page.getByTestId(`add-to-cart-${item}`).click();
    }

    async removeFromCart(item){
        await this.page.getByTestId(`remove-${item}`).click();
    }

    async openCart(){
        await this.shoppingCart.click();
    }

    async getNames(){
        return await this.names.allTextContents();
    }

    async getPrices(){
        const texts = await this.price.allTextContents();
        return texts.map((t) => Number(t.replace('$', '')));
    }

    async openCart(){
    await this.shoppingCart.click();
    await this.page.waitForURL(/cart\.html/);
    }
}

module.exports={InventoryPage};