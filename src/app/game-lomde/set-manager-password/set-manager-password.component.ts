import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { UserDetailsService } from '../../Services/user-details.service';
import { Router } from '@angular/router';
import { RoutingService } from '../../Services/routing.service';
import { Title } from '@angular/platform-browser';
import { UserFormDataStoreService } from '../../Services/Stores/user-form-data-store.service';

@Component({
  selector: 'app-set-manager-password',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatIconModule,MatButtonModule,MatCheckboxModule],
  templateUrl: './set-manager-password.component.html',
  styleUrl: './set-manager-password.component.scss',
  standalone:true
})
export class SetManagerPasswordComponent implements OnInit{
  
  constructor(private service:UserDetailsService,private routingService:RoutingService,private titleService: Title){}
  managerPasswordForm!: FormGroup;
  userType!:string;


  ngOnInit(): void {
    this.titleService.setTitle('הגדר סיסמת ניהול')
    this.setForm(); 
  }

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  setForm(){
      this.managerPasswordForm = new FormGroup({
      password:new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]),
      passwordAgain:new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]),
      rememberMe:new FormControl(false)
    })
  }

  updateErrorMessage(fieldName:string):string {
  const field = this.managerPasswordForm.get(fieldName)
  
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
  return '';
}
onSubmit(){
  if(this.managerPasswordForm.valid){
    this.goaddManagerPassword()
    this.userType = 'Manager'
    sessionStorage.setItem('UserType',this.userType);
  }
  else{
   this.managerPasswordForm.markAllAsTouched();
   console.log('טופס לא תקין');
  }
}
goaddManagerPassword(){
    this.service.addManagerPassword(this.managerPasswordForm.get('password')?.value);
}
goToAddPlayer(){
  this.routingService.goToAddPlayer();
}

}
