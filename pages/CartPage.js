class CartPage{
    constructor(page){
        this.page=page;
        this.itemname=page.getByTestId('cart-item-name');
        this.checkoutButton=page.getByTestId('checkout');

    }

    async checkout(){
        await this.checkoutButton.click();
    }
}

module.exports={CartPage};