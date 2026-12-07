import {test, expect} from '@playwright/test';

test("GET API Test", async({request}) => {              //connect with API we using request

    const response = await request.get("https://jsonplaceholder.typicode.com/users/1");
    const responseBody = await response.json();
    console.log(responseBody);
    //to check/get response
    console.log(response.status());
    expect(response.status()).toBe(200);
});