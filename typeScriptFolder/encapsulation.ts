class BankAccount{
    private balance : number = 500000;

    deposite (amount : number){
        this.balance = this.balance + amount;
    }

    getBalance(){
        return this.balance;
    }
}
let account = new BankAccount();
account.deposite(1000);
console.log(account.getBalance()); //501000
account.deposite(3000);
console.log(account.getBalance()); //504000