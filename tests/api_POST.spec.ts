import {test, expect} from '@playwright/test';

test("POST API Test", async({request}) => {              //connect with API we using request

    const response = await request.post("https://jsonplaceholder.typicode.com/users",
        {
            data : {
                "firstname" : "navya",
                "lastname" : "K P",
                "DOB" : "16/10/1996"
            }
        }
    );
    const responseBody = await response.json();
    console.log(responseBody);
    //to check/get response
    console.log(response.status());
    expect(response.status()).toBe(201);
});