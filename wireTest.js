import { LightningElement,api,wire } from 'lwc';
import Id from '@salesforce/user/Id'
import {getRecord} from 'lightning/uiRecordApi'
import USER_NAME from '@salesforce/schema/User.Name'
import USER_EMAIL from '@salesforce/schema/User.Email'
const fields=[USER_NAME,USER_EMAIL]
export default class WireTest extends LightningElement {
    userId=Id;
    userdetails;
    @wire(getRecord,{recordId:'005KZ000002rfT8YAI',fields})
    TestHandler({data,error}){
        if(data){
            this.userdetails=data
            console.log(data);  
    }
    else{
        console.log(error);
    }

}
}