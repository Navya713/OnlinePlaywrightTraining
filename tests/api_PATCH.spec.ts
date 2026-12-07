import {test, expect} from '@playwright/test';

test("PATCH API Test", async({request}) => {              //connect with API we using request

    const response = await request.patch("https://jsonplaceholder.typicode.com/users/1",
        {
            data : {
                "mobile" : "123456789"
            }
        }
    );
    const responseBody = await response.json();
    console.log(responseBody);
    //to check/get response
    console.log(response.status());
    expect(response.status()).toBe(200);
    expect(responseBody.mobile).toBe("123456789");
});