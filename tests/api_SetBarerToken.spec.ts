import {test, expect} from '@playwright/test';

test("Set Barere Token API Test", async({request}) => {              //connect with API we using request

    const requestHeaders = {
        "Accept" : "application/json",
        "Authorization" : "Barer Token"  //dummy token
    }
    const response = await request.get("https://jsonplaceholder.typicode.com/users/1", 
        {
                headers : requestHeaders
                    
    });
    //fetch configured request header
    console.log( "Request Headers : ", requestHeaders);

    //Fetch individual request headers
    console.log("Barer Token :" , requestHeaders["Authorization"]);

    //fetch response header
    console.log("Response Header", response.headers());
    expect(response.status()).toBe(200);
    
});