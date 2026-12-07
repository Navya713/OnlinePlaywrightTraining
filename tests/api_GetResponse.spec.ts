import {test, expect} from '@playwright/test';

test("Get response Headers API Test", async({request}) => {              //connect with API we using request

    const response = await request.get("https://jsonplaceholder.typicode.com/users/1"); //path parameter
    const headers =  response.headers();
    console.log(headers);
    console.log(headers["content-type"]);
    expect(headers["content-type"]).toContain("application/json"); // partial validation
    expect(headers["content-type"]).toBe("application/json; charset=utf-8"); //exact validation

});