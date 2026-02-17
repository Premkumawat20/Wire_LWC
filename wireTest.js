import { LightningElement,api,wire } from 'lwc';
import Id from '@salesforce/user/Id'
import {getFieldValue, getRecord} from 'lightning/uiRecordApi'
import { getObjectInfo, getPicklistValues} from 'lightning/uiObjectInfoApi';
import USER_NAME from '@salesforce/schema/User.Name'
import USER_EMAIL from '@salesforce/schema/User.Email'
const FIELDS=[USER_NAME,USER_EMAIL]
import ACCOUNT_OBJECT from '@salesforce/schema/Account'
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry'
import ACCOUNT_NAME from '@salesforce/schema/Account.Name'
import ACCOUNT_Employees from '@salesforce/schema/Account.NumberOfEmployees'
export default class WireTest extends LightningElement {
  recordTypeIdForIndustry;
  @api recordId;

    //Lightning/uiRecorddApi. this is used to fetch record information 
    name
    Employees
    userId=Id; 
    userdetails;
    Objectdetails;
   // RecordTypeIdForIndustry='012KZ000001CzypYAC';
    @wire(getRecord,{recordId:'$userId',fields:FIELDS})
    TestHandler({data,error}){
        if(data){
            this.userdetails=data
           // console.log(data);  
    }
    else{
       // console.log(error);
    }
  }
  
  //LightinguiObjectInfoApi which is used to fetch object information
   
  @wire(getObjectInfo,{objectApiName:ACCOUNT_OBJECT})
  Objectdetail({data,error}){
    if(data){
         this.Objectdetails=data;
      //   console.log(data);
    }
    else{
       // console.log(error)
    }
  }


  // Get Picklist value using wire
   @wire(getObjectInfo,{objectApiName:'Account'})
   Handler({data,error}){
    if(data){
      console.log(data)
      this.recordTypeIdForIndustry=data.defaultRecordTypeId;
    }
    else{

    }
   }

  @wire(getPicklistValues,{recordTypeId:'$recordTypeIdForIndustry',fieldApiName:INDUSTRY_FIELD})
  IndustryPicklist({data,error}){
    if(data){
     // console.log("Objectdetails.defaultRecordTypeId"+ RecordTypeIdForIndustry);
    //   console.log("Objectdetails.defaultRecordTypeId"+ this.recordTypeIdForIndustry.data);
      console.log("industry picklist"+ data)
    }
    else{
       //console.log("Objectdetails.defaultRecordTypeId"+ RecordTypeIdForIndustry);
        
    }
  }

   @wire(getRecord,{recordId:'$recordId',fields:[ACCOUNT_NAME,ACCOUNT_Employees]} )
   getAccountHandler({data}){
    console.log(data)
   }

     @wire(getRecord,{recordId:'$recordId',fields:[ACCOUNT_NAME,ACCOUNT_Employees]} )
     getAccountHandler({data}){
    console.log(data)
    this.name=getFieldValue(data,ACCOUNT_NAME);
    this.Employees=getFieldValue(data,ACCOUNT_Employees);
   }


  
}
