import {test, expect} from '@playwright/test';

test("PUT API Test", async({request}) => {              //connect with API we using request

    const response = await request.put("https://jsonplaceholder.typicode.com/users/1",
        {
            data : {
                "firstname" : "navya updated",
                "lastname" : "K P updated",
                "DOB" : "16/10/1996 updated"
            }
        }
    );
    const responseBody = await response.json();
    console.log(responseBody);
    //to check/get response
    console.log(response.status());
    expect(response.status()).toBe(200);
    expect(responseBody.firstname).toBe("navya updated");
});