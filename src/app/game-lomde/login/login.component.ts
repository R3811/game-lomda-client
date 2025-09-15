import { Component, Inject, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogContent} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { UserDetailsService } from '../../Services/user-details.service';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RoutingService } from '../../Services/routing.service';
import { Title } from '@angular/platform-browser';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatCheckboxModule,
    MatDialogContent,MatDialogActions,ReactiveFormsModule,MatTabsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone:true
})
export class LoginComponent implements OnInit{
  
  constructor(private userSrv: UserDetailsService,private routingService:RoutingService,private titleService: Title,
   @Inject(MAT_DIALOG_DATA) public fromPlayersBoard?:boolean){}
  readonly dialog = inject(MatDialog);
  notExsitsMessage = signal(''); 
  logInForm!: FormGroup;
  typeTab:string='Player';

ngOnInit(): void {
    this.titleService.setTitle('התחברות וכניסה')
    this.setForm();
    // this.rememberMyDetails(this.typeTab);
}

setForm(){
  this.logInForm = new FormGroup({
      fullName:new FormControl('',[Validators.required,Validators.minLength(2),Validators.maxLength(15)]),
      password:new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]),
      rememberMe:new FormControl(false)
  })
}

hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
}

updateErrorMessage(fieldName:string):string {
  const field = this.logInForm.get(fieldName)
  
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
  if(this.logInForm.valid)
    this.goLoginOfUser()
  else{
    console.log('הטופס לא תקין');
    this.logInForm.markAllAsTouched();}
}

onTabChange(event: MatTabChangeEvent) {
  const tabName = event.tab.textLabel; 
  this.typeTab = tabName;
  // this.rememberMyDetails(this.typeTab);
}

goLoginOfUser() {
   
  this.userSrv.loginOfUser(
    this.logInForm.get('fullName')?.value,
    this.logInForm.get('password')?.value,
    this.logInForm.get('rememberMe')?.value,
    this.typeTab)
  .subscribe(result => {
  if (result?.success) {
    this.close();
    this.routingService.goToHomePage(result.alert);
    alert('התחברות הצליחה, ברוך הבא');
  } else {
    this.updateNotExsitsMessage(result?.message || '');
  }
});
} 
         
updateNotExsitsMessage(message: string) { 
  this.notExsitsMessage.set(message);
}

OpenRegistrationToPlay(){
    this.close();
    this.routingService.goToRegistration('PlayToBeImpressed');
}

rememberMyDetails(type:string){
  const tokens = Object.keys(localStorage).filter(k => k === type).map(k => localStorage.getItem(k)!).filter(v => v !== null);

  this.userSrv.getLoginDetailsAuto(tokens);
}

close(){
  this.dialog.closeAll();
}
}