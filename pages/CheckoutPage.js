class CheckoutPage {
    constructor(page){
        this.page=page;
        this.firstName=page.getByTestId('firstName');
        this.lastName=page.getByTestId('lastName');
        this.postalCode=page.getByTestId('postalCode');
        this.continueButton=page.getByTestId('continue');
        this.finishButton=page.getByTestId('finish');
        this.cancelButton=page.getByTestId('cancel');
        this.error=page.getByTestId('error');
        this.itemNames=page.getByTestId('inventory-item-name');
        this.completeHeader=page.getByTestId('complete-header');
    }

    async fillDetails(first,last,zip){
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(zip);
    }

    async continueToOverview(){
        await this.continueButton.click();
    }

    async finish(){
        await this.finishButton.click();
    }

    async cancel(){
        await this.cancelButton.click();
    }
}

module.exports={CheckoutPage};