import {test as base} from '@playwright/test';

type MyFixtures = {
    username :string;
};

export const test = base.extend<MyFixtures>({
    username : async({}, use)=>{
        await use('navya');
    }
})