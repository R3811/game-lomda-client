import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { AdditionalPremission } from '../../interfaces/game-lomda/player';

@Component({
  selector: 'app-additional-permissions',
  imports: [ 
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    MatCheckboxModule],
  templateUrl: './additional-permissions.component.html',
  styleUrl: './additional-permissions.component.scss'
})

export class AdditionalPermissionsComponent implements OnInit {
  additionalPremissions!: FormGroup;
  times: string[] = []; //ליצירת הסרגל שעות
  isTimeLimited:boolean =false;
  @Output() additionalDataEmitter = new EventEmitter<any>();

  ngOnInit(): void {
    this.setForm();
    this.generateTimes();
  }

  setForm() {
    this.additionalPremissions = new FormGroup({
      StartTime: new FormControl('', Validators.required),
      EndTime: new FormControl('', Validators.required),
      IsActivePlayer:new FormControl(true),
      IsInOrder:new FormControl(true),
      Duration:new FormControl(0,Validators.required)
    });
  }
  
  toggleTimeLimit(){
    this.isTimeLimited = !this.isTimeLimited;
  }

  isTimeLimit():boolean{
    if(!this.isTimeLimited){
       this.additionalPremissions.get('StartTime')?.disable();
       this.additionalPremissions.get('EndTime')?.disable();
       this.additionalPremissions.get('Duration')?.disable();
    }
    else{
       this.additionalPremissions.get('StartTime')?.enable();
       this.additionalPremissions.get('EndTime')?.enable();
       this.additionalPremissions.get('Duration')?.enable();
    }
     return this.isTimeLimited === true;
  }

  generateTimes(): void {
    this.times = Array.from({ length: 48 }, (_, i) => {
      const hour = Math.floor(i / 2);
      const minute = i % 2 === 0 ? '00' : '30';
      return `${hour.toString().padStart(2, '0')}:${minute}`;
    });
  }

  updateTime(value: string, type: 'start' | 'end') {
    if (type === 'start') 
     this.additionalPremissions.get('StartTime')?.setValue(value);
    else 
    this.additionalPremissions.get('EndTime')?.setValue(value);
  }

  selectTime(time: string, type: 'start' | 'end') {
    if (type === 'start') 
      this.additionalPremissions.get('StartTime')?.setValue(time);
    else 
      this.additionalPremissions.get('EndTime')?.setValue(time); 
}

onSubmit() {
  if (this.additionalPremissions.valid) {
    let data: AdditionalPremission;
    if(this.isTimeLimit()){
      data = {
      StartTime: this.additionalPremissions.get('StartTime')?.value,
      EndTime: this.additionalPremissions.get('EndTime')?.value,
      IsActivePlayer: this.additionalPremissions.get('IsActivePlayer')?.value,
      IsInOrder:this.additionalPremissions.get('IsInOrder')?.value,
      Duration: this.additionalPremissions.get('Duration')?.value
    };}
    else{
      data = {
      IsActivePlayer: this.additionalPremissions.get('IsActivePlayer')?.value,
      IsInOrder:this.additionalPremissions.get('IsInOrder')?.value
     }
    }
    this.additionalDataEmitter.emit(data);
  } 
  else{
    console.log('הטופס לא תקין');
    this.additionalPremissions.markAllAsTouched();  
  }     
}

reset() {
  this.setForm(); 
  this.isTimeLimited = false;
  this.isTimeLimit();
}
}
