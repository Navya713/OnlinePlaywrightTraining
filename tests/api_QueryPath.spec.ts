import {test, expect} from '@playwright/test';

test("PATH PARAMETER API Test", async({request}) => {              //connect with API we using request

    const userID = 1;

    //1st way path paramenter
    const response = await request.get("https://jsonplaceholder.typicode.com/users/" + userID);
    const responseBody = await response.json();
    console.log(responseBody);
    //to check/get response
    expect(response.status()).toBe(200);

    //2nd way
    const response2 = await request.get(`https://jsonplaceholder.typicode.com/users/${userID}`);
    const responseBody2 = await response.json();
    console.log(responseBody);
    //to check/get response
    expect(response.status()).toBe(200);
})

    //Note: query parameter cannnot show you as dummy api request url does not support it
    //query paramenter syntax

    test("GET API Test", async({request}) => {           
    const response = await request.get("https://jsonplaceholder.typicode.com/users/1",
        {
            params : {
                username : "navya",
                userRole : "QA ENgineer"
            }
        }
    );
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());
    expect(response.status()).toBe(200);
})