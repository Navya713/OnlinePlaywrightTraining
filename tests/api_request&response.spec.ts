import {test, expect} from '@playwright/test';

test("REQUEST RESPONSE API Test", async({request}) => {              //connect with API we using request

    const response = await request.get("https://jsonplaceholder.typicode.com/users/1");
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("status code : " + response.status());
    console.log("status Text : " + response.statusText());

    console.log("Response URL : " , response.url());
    console.log("Headers : " , response.headers());
    console.log("Success : " , response.ok);



});