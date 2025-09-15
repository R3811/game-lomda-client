import { Component, inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { FULL_TEXT } from './full-text';
import { AudioService } from '../serviceOfMain/audio.service';

@Component({
  selector: 'app-instructions',
  imports: [MatDialogActions],
  templateUrl: './instructions.component.html',
  styleUrl: './instructions.component.scss'
})
export class InstructionsComponent implements OnInit{
  constructor(private audioS:AudioService){}
  fullText: string = FULL_TEXT;
  displayedText: string = '';
  index: number = 0;
  typingSpeed: number = 130;
  
  readonly dialog = inject(MatDialog);
  startToPlay:boolean = false;

  ngOnInit() {
    this.audioS.playInstructions();
    this.type(); 
  }

type() {
  if (this.index < this.fullText.length) {
    this.displayedText += this.fullText.charAt(this.index);
    this.index++;
    setTimeout(() => this.type(), this.typingSpeed);
  } else {
    setTimeout(() => {
      this.startToPlay = true;
    }, 1000);
  }
}
  
closeInstructions() {
  this.audioS.puseInstructions();
  this.dialog.closeAll();
}


  
}
