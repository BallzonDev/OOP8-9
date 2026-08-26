class PaymentGateway {
    process(amount: number): void {
        console.log(`Processing payment of $${amount}`);
    }
}

class CreditCardPayment extends PaymentGateway {
    process(amount: number): void {
        console.log(`Processing credit card payment of $${amount}`);
    }
}

class PayPalPayment extends PaymentGateway {
    process(amount: number): void {
        console.log(`Redirecting to PayPal for payment of $${amount}`);
    }
}

function executePayment(p: PaymentGateway, amt: number): void {
    p.process(amt);
}

const ccPayment = new CreditCardPayment();
const paypalPayment = new PayPalPayment();

executePayment(ccPayment, 100); 
executePayment(paypalPayment, 200); 