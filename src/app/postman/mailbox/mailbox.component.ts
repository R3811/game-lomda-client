import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, input, OnInit, Output, SimpleChanges } from '@angular/core';
import { TargetLocation } from '../../interfaces/postmanGame/target-location';
import { Words, WordsWithMailboxId } from '../../interfaces/postmanGame/words';
import { MixingService } from '../../Services/postmanGame/mixing.service';
import { PostManService } from '../../Services/postmanGame/post-man.service';

@Component({
  selector: 'app-mailbox',
  imports: [CommonModule],
  templateUrl: './mailbox.component.html',
  styleUrl: './mailbox.component.scss',
  standalone:true
})
export class MailboxComponent implements OnInit{

constructor(private mixService:MixingService,private postmanService:PostManService){}
 @Input() mailbox!:any;
 @Input () currentWord!:WordsWithMailboxId;
 @Input() currentStage!:number;
 @Input() wordFromNote!:string;
 @Output() targetLocation = new EventEmitter<TargetLocation>(); 
 @Output() openNote = new EventEmitter<void>();
 wordMixedForThisBox!:string;
 currentMailbox='';
 private lastMailboxRect!: TargetLocation;

ngOnInit(): void {
  this.setImage();
  this.wordMixedForThisBox =this.wordForThisBox();
}

ngOnChanges(changes: SimpleChanges){
   if (changes['currentWord']) {
      this.wordMixedForThisBox = this.wordForThisBox();
    }
   if(changes['currentStage']){
     this.setImage()
   }
   if(changes['wordFromNote']){
    
   if (this.mailbox.id == this.currentWord.mailboxId) {
       this.wordMixedForThisBox = this.wordFromNote;
        if (this.lastMailboxRect) {
        this.targetLocation.emit(this.lastMailboxRect);
        }
    }
  }  
}

handleStateAction(event: MouseEvent){
 
  if(this.currentStage === 1)
    this.setPositionOfMailbox(event);
  else{
    this.setPositionOfMailbox(event,2)
    if(this.mailbox.id === this.currentWord.mailboxId){
    this.goOpenNote();}
 }
}

setPositionOfMailbox(event: MouseEvent,stage?:number) {
  const mailboxRect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const currentMailboxRect:TargetLocation ={
    id:this.mailbox.id,
    left:mailboxRect.left,
    top:mailboxRect.top,
    width:mailboxRect.width
  }

  if(stage === 2 && this.mailbox.id === this.currentWord.mailboxId){
    this.lastMailboxRect = currentMailboxRect;
  }
  else
  this.targetLocation.emit(currentMailboxRect);
}

goOpenNote(){
  this.openNote.emit();
}

wordForThisBox(): string {
    if (this.mailbox.id === this.currentWord.mailboxId) {
      if (this.currentStage === 1) {
        return this.currentWord.wordText;
      } else {
        return ''
      }
    }

  return this.currentStage === 1 ? this.wordOfStageOne() : this.wordOfStageTwo();
}


wordOfStageOne():string{
  const wordForThisBox = this.mixService.mixRandomWord(this.currentWord.wordText);
  return wordForThisBox;
}

wordOfStageTwo():string{
  const wordForThisBox = this.postmanService.getWordForMailbox(this.currentWord.wordText)
  return wordForThisBox
}

setImage(): void {
  if (this.currentStage === 1) {
      this.currentMailbox = 'assets/images/postman-game/mail-box 1.png'; 
    } else if (this.currentStage === 2) {
      this.currentMailbox = 'assets/images/postman-game/mail-box 2.png';}
}
}
