import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MailboxComponent } from '../mailbox/mailbox.component';
import { TargetLocation } from '../../interfaces/postmanGame/target-location';
import { WordsWithMailboxId } from '../../interfaces/postmanGame/words';
import { MixingService } from '../../Services/postmanGame/mixing.service';
import { PostManService } from '../../Services/postmanGame/post-man.service';

@Component({
  selector: 'app-main-mailbox',
  imports: [MailboxComponent],
  templateUrl: './main-mailbox.component.html',
  styleUrl: './main-mailbox.component.scss',
  standalone: true
})
export class MainMailboxComponent implements OnInit{

  constructor(private postManService: PostManService,private mixService:MixingService) { }
  mailboxesId: number[] = [];
  mailboxes :any[] = [];
  @Input () currentWord!:WordsWithMailboxId;
  @Input() currentStage!:number;
  @Input() wordFromNote!:string;
  @Output() targetLocation = new EventEmitter<TargetLocation>();
  @Output() openNote = new EventEmitter<void>();
   

  ngOnInit(): void {
    this.loadMailboxes();
  }

  loadMailboxes(): void {
  this.postManService.getMailboxesId().subscribe(
    (data: number[]) => {
      const leftValues = [
        '1%',   
        '20%',
        '37.5%',
        '56.5%',
        '76%'
      ];

      const shuffledLeftValues = this.mixService.mixArray(leftValues);

      this.mailboxes = data.map((id, index) => ({
        id: id,
        left: shuffledLeftValues[index] || null
      }));
    },
    (error: any) => {
      console.error('Error fetching mailboxes:', error);
    }
  );
}

getTargetLocation(data:TargetLocation){
  this.targetLocation.emit(data);
}

goOpenNote(){
  this.openNote.emit();
}

}
