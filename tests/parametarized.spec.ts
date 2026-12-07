import {test, expect} from '@playwright/test';

const users =[
   {username: 'admin', password:'password1'},
   {username: 'admin', password:'password2'},
   {username: 'admin', password:'password3'}
];
 
for(const user of users){
    test(`login test - ${user.username}`, async() =>{
        console.log('Username:' + user.username);
        console.log('Password:' + user.password);

        expect(user.username.length).toBeGreaterThan(0);

    })
}