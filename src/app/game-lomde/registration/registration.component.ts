import { Component, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { DetailsRegistrationService } from '../../Services/details-registration.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { UserDetailsService } from '../../Services/user-details.service';
import { RoutingService } from '../../Services/routing.service';
import { TempDetailsStoreService } from '../../Services/Stores/temp-details-store.service';

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatIconModule,MatButtonModule,MatCheckboxModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
  standalone:true
})

export class RegistrationComponent implements OnInit{
 constructor(private titleService: Title,private service:DetailsRegistrationService,private router:ActivatedRoute,private routingService:RoutingService,
  private serviceUser:UserDetailsService,private tempService:TempDetailsStoreService){}
 
 typedetailes!:any;
 detailes!:any;
 submitted:boolean = false;
 registrationForm!: FormGroup;
 data!:any;
 Ierrors = signal(''); 

 ngOnInit(): void {
  this.typedetailes = this.router.snapshot.paramMap.get('type');
  this.SetTitle();
  this.GoSetDetailsRegistration();
  this.SetForm();
  if(this.tempService.getTempData())
    this.fillFieldsFromTemp();
 }

 hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
}
SetTitle(){
   if(this.typedetailes == 'PlayToBeImpressed')
      this.titleService.setTitle('רישום למשחק החינמי');
    else
      this.titleService.setTitle('רישום ורכישת מנוי');
};
   
GoSetDetailsRegistration(): void{
  this.detailes = this.service.SetDetailsRegistration(this.typedetailes);
};

SetForm(){
this.registrationForm = new FormGroup({
    firstName:new FormControl('',[Validators.required,Validators.minLength(2),Validators.maxLength(8)]),
    lastName:new FormControl('',[Validators.required,Validators.minLength(2),Validators.maxLength(15)]),
    phone:new FormControl('',[Validators.required,Validators.pattern(/^0\d{1,2}\d{6,7}$/)]),
    email:new FormControl('',[Validators.required,Validators.email]),
    SubscriptionPrefix:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(5)]),
    SubscriptionPrefixAgain:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(5)]),//ליצור ולידציה מותאמת אישית דחוף!!
    receiveEmails:new FormControl(false),
    rememberMe:new FormControl(false),
    agreeTermsUse:new FormControl(false,[Validators.requiredTrue]),
  })
};

fillFieldsFromTemp() {
  const tempData = this.tempService.getTempData();
  if (tempData) {
    this.registrationForm.patchValue({
      firstName: tempData.FirstName,
      lastName: tempData.LastName,
      email: tempData.Email,
      receiveEmails: tempData.ReceiveEmails,
      phone: tempData.Phone
    });
  }
}
 

isRegistration():boolean{
   if(this.typedetailes == 'PlayToBeImpressed'){
    this.registrationForm.get('SubscriptionPrefix')?.disable();
    this.registrationForm.get('SubscriptionPrefixAgain')?.disable();
    return false
    }
    else{
      this.registrationForm.get('SubscriptionPrefix')?.enable();
      this.registrationForm.get('SubscriptionPrefixAgain')?.enable();
      return true
    }
    
};
// passwordIsMatch(passwordAgain:string){// באמצע צריך לבדוק מה מדויק 
//   if(this.registrationForm){
//     const password = this.registrationForm.get('password')?.value;
//     const passwordAgain = this.registrationForm.get('passwordAgain')?.value;

//     return password === passwordAgain;
//   }
// }

updateErrorMessage(fieldName:string):string {//לסדר ולידציה שתדגיש באדום את הצקבוקס תנאי שימוש וולידציה שתשווה את האימות לסיסמא
  const field = this.registrationForm.get(fieldName)
  
  if (field?.hasError('required')) {
      return 'שדה חובה';
  }  
  if (field?.hasError('minlength')) {
    const minError = field.errors?.['minlength'] as {requiredLength:number;actualLength: number  }
    return `יש להזין מינימום ${minError.requiredLength} תווים, הוזנו ${minError.actualLength}`;
  }

  if (field?.hasError('maxlength')) {
    const maxError = field.errors?.['maxlength'] as {requiredLength:number;actualLength: number  }
    return `מקסימום ${maxError.requiredLength} תווים. הוזנו ${maxError.actualLength}.`;
  }
  if (field?.hasError('pattern')) {
    return 'מספר טלפון לא תקין'
  }
  if (field?.hasError('email')) {
      return 'מייל לא תקין';
  } 
      return '';
  }

onSubmit(){
  this.submitted = true;//לטפל בזה שלא רק יעצור את השליחה אלא גם יצבע באדום את השדה במידה ולא שווה וכן יציג הודעת שגיאה
  if(this.registrationForm.valid&& this.registrationForm.get('SubscriptionPrefixAgain')?.value === this.registrationForm.get('SubscriptionPrefix')?.value){
      if(this.typedetailes == 'PlayToBeImpressed')
         { 
           this.prepareDataToTemp();
           this.serviceUser.postTemp(this.data); 
           this.tempService.setTempData(this.data);
           this.routingService.goToFreeGame();
         }
      else{
          this.prepareDataToUser();
          this.serviceUser.isValidUserRegistrationDetails(this.data).subscribe(isValid => {
           if (isValid) 
             this.routingService.goToSubscriptionPackages();
          else
             this.updateErrors(this.serviceUser.errors)
          });  
        
    }
  }
  else{
    console.log('הטופס לא תקין');
    this.registrationForm.markAllAsTouched();
  }
}

prepareDataToUser(){
 this.data = ({
     FirstName:this.registrationForm.get('firstName')?.value,
     LastName:this.registrationForm.get('lastName')?.value,
     Email:this.registrationForm.get('email')?.value, 
     ReceiveEmails:this.registrationForm.get('receiveEmails')?.value,
     Phone:this.registrationForm.get('phone')?.value,
     SubscriptionPrefix:this.registrationForm.get('SubscriptionPrefix')?.value
  });
      
}
prepareDataToTemp(){ 
  this.data = ({
      FirstName:this.registrationForm.get('firstName')?.value,
      LastName:this.registrationForm.get('lastName')?.value,
      Email:this.registrationForm.get('email')?.value, 
      ReceiveEmails:this.registrationForm.get('receiveEmails')?.value,
      Phone:this.registrationForm.get('phone')?.value,
    });
}
updateErrors(errors: string[]) { 
  // this.Ierrors.set(errors.join());
}

}
