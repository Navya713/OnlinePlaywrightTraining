class readOnly{
    empName = "navya";
    readonly company = "xyz";
}

let r1 = new readOnly();
r1.empName = "nag";
console.log(r1.empName);
//r1.company = "abc"; //Cannot assign to 'company' because it is a read-only property
