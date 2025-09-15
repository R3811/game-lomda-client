import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DetailsRegistrationService {

  constructor() { }
  content:any = [
  {
    titleText: 'הרשמה למשחק החינמי',
    buttonText: 'מעבר למשחק'
  },
  {
    titleText: 'יצירת חשבון',
    buttonText: 'לבחירת חבילה מותאמת עבורכם'
  }
];

   SetDetailsRegistration(type:string):any{
    if(type == 'PlayToBeImpressed')
      return this.content[0];
    else
      return this.content[1];
   } 
  
}
