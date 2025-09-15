import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Title } from '@angular/platform-browser';
import { SetPlayerService } from '../../Services/set-player.service';
import { PlayerDetails } from '../../interfaces/game-lomda/player';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-details',
  imports: [MatFormFieldModule, MatInputModule,ReactiveFormsModule,MatDatepickerModule,
    MatIconModule,MatButtonModule,MatCheckboxModule,CommonModule],
  templateUrl: './player-details.component.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './player-details.component.scss'
})
export class PlayerDetailsComponent {
constructor(private titleService: Title){}
  addPlayerDetails!: FormGroup;
  imageUrl: string | ArrayBuffer | null = null;
  @Output() playerDataEmitter = new EventEmitter<PlayerDetails>();
  
 ngOnInit(): void {
    this.titleService.setTitle('פרטי שחקן');
    this.setForm();  
 }

 setForm(){
    this.addPlayerDetails = new FormGroup({
      PlayerName:new FormControl('',[Validators.required,Validators.minLength(2),Validators.maxLength(15)]),
      DateOfBirth:new FormControl(null,Validators.required),
      PlayerPassword:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(5)]),
    });
 }
 
 hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

 updateErrorMessage(fieldName:string):string {
  const field = this.addPlayerDetails.get(fieldName)
  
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

onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    this.previewImage(file);
}

previewImage(file: File): void {
    const reader = new FileReader();
    reader.onload = () => {
      this.imageUrl = reader.result;
    };
    reader.readAsDataURL(file);
}

onSubmit(){
  if(this.addPlayerDetails.valid){
    const data:PlayerDetails = ({
        PlayerName:this.addPlayerDetails.get('PlayerName')?.value,
        DateOfBirth:this.addPlayerDetails.get('DateOfBirth')?.value,
        PlayerPassword:this.addPlayerDetails.get('PlayerPassword')?.value, 
        // ProfilePicture:this.imageUrl
      });
      this.playerDataEmitter.emit(data); 
    }
   else{
    console.log('הטופס לא תקין');
    this.addPlayerDetails.markAllAsTouched();}
}

reset() {
    this.setForm();         
    this.imageUrl = null; 
    this.addPlayerDetails.markAsPristine();
    this.addPlayerDetails.markAsUntouched();
  }
}
