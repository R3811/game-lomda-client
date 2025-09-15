import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-manger-password-verification',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule,ReactiveFormsModule],
  templateUrl: './manger-password-verification.component.html',
  styleUrl: './manger-password-verification.component.scss',
  standalone:true
})
export class MangerPasswordVerificationComponent implements OnInit{
  constructor(private titleService: Title){}
  PasswordVerificationForm!: FormGroup;
  
  ngOnInit(): void {
    this.titleService.setTitle('אימות סיסמא וכניסה כמנהל')
    this.setForm();
  }
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  setForm(){
  this.PasswordVerificationForm = new FormGroup({
      password:new FormControl('',[Validators.required,Validators.minLength(8),Validators.maxLength(9)])
    })
  }
  updateErrorMessage(fieldName:string):string {
  const field = this.PasswordVerificationForm.get(fieldName)
  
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
  if(this.PasswordVerificationForm.valid){
    console.log('ברוך הבא');
    this.verifyPassword();
  }
  else{
    console.log('הטופס לא תקין');
    this.PasswordVerificationForm.markAllAsTouched();}
}

verifyPassword(){
  
}

}
