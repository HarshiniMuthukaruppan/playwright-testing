class CartPage {
    constructor(page){
        this.page=page;
        this.itemNames=page.getByTestId('inventory-item-name');
        this.checkoutButton=page.getByTestId('checkout');
    }

    async checkout(){
        await this.checkoutButton.click();
    }
}

module.exports={CartPage};