import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { MainMailboxComponent } from '../main-mailbox/main-mailbox.component';
import { WordsWithMailboxId } from '../../interfaces/postmanGame/words';
import { TargetLocation } from '../../interfaces/postmanGame/target-location';
import { CommonModule } from '@angular/common';
import { PostManService } from '../../Services/postmanGame/post-man.service';
import { InstructionsComponent } from '../instructions/instructions.component';
import { MatDialog } from '@angular/material/dialog';
import { AudioService } from '../serviceOfMain/audio.service';
import { AnimationService } from '../serviceOfMain/animation.service';
import { PROGRESS_COLORS } from './PROGRESS_COLORS';
import { RoutingService } from '../../Services/routing.service';
import { FormsModule } from '@angular/forms';
import { PlaySessions } from '../../interfaces/game-lomda/play-sessions';
import { PlaySessionService } from '../../Services/play-session.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-main-postman-game',
  imports: [MainMailboxComponent,CommonModule,FormsModule],
  templateUrl: './main-postman-game.component.html',
  styleUrl: './main-postman-game.component.scss'
})
export class MainPostmanGameComponent implements OnInit{
   constructor(
    private postmanService: PostManService,
    private cdr: ChangeDetectorRef,
    private audioS: AudioService,
    private animationS: AnimationService,
    private routingService: RoutingService,
    private playSessionS: PlaySessionService,
    private route: ActivatedRoute
  ) {}
  readonly dialog = inject(MatDialog);
  // לפתיחת הדיאלוג
  previousUrl = ''
  // לשמירת ניתוב קודם
  currentStage = 1;
  // לזיהוי מה השלב הנוכחי
  currentWord!:WordsWithMailboxId;
  // המילה הנוכחית
  countOfWord:number=0;
  // מספר ניסיונות - ספירת מילים שהוגרלו
  countOfTempotTry:number=0;
  // מספר נסיונות על מעטפה
  countOfSuccess:number=0;
  // מספר הצלחות
  score = 0;
  // ציון
  feedback='';
  // פידבק בהתאמה לציון
  isGameOver=false;
  // מצב משחק 
  targetLocation!:TargetLocation;
  // מיקום לאנימציות
  postmanTarget = '' ;
  // מיקום דוור
  envelopeStyle = {
    left:'',  
    bottom:'',
    transform:'rotate(0deg)',
    opacity:''
  }  
  // מיקום מעטפה
  showNote = {
    width:'',
    opacity:''
  };
  //תצוגת פתק 
  noteText: string = '';
  // מקבל את הקלט של ההקלדת מילים
  wordFromNote='';
  // מילה לתיבה
  startTimeStage: Date | null = null;
  endTimeStage: Date | null = null;
  // לספירת זמן
  gameId: number | null = null;
  // שליפת פרמטר ניתוב

  ngOnInit(): void {
    this.gameId = Number(this.route.snapshot.paramMap.get('gameId'));
    this.startTimeStage = new Date();
    this.openInstructions();
  }
  // טוען מילים, מתחיל משחק, פותח הוראות, מתחיל מונה זמן
  goOpenInstructions(){
    this.audioS.puseBackgroundMusic();
    this.openInstructions();
  }
  
openInstructions(): void {
  const dialogRef = this.dialog.open(InstructionsComponent, {
    height: '80%',
    width: '30%',
    autoFocus: true,
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(() => {
    this.postmanService.getWords().subscribe(() => {
      this.getCurrentWord();
    });
    this.audioS.playBackgroundMusic();
  });
}
  // פותח דיאלוג

getCurrentWord(){ 
  this.currentWord = this.postmanService.getRandomWord(); 
  this.audioS.playAudioWord(this.currentWord.audioWordUrl);
  this.countOfWord++;   
}
//קבלת מילה נוכחית

updateTargetLocation(data:TargetLocation){
  this.targetLocation = data; 
  this.postmanTarget = this.animationS.postmanWalk(this.targetLocation);
  this.envelopeStyle.left = this.animationS.envelopeFirsMove(this.targetLocation);
  this.cdr.detectChanges();

  this.moveEnvelopeToMailboxAndIsMatch();
}

moveEnvelopeToMailboxAndIsMatch(){
     setTimeout(() => {
        this.envelopeStyle =this.animationS.envelopeOnMailbox(this.targetLocation);
      setTimeout(() => {
        this.isEnvelopeMailBoxMatch();
      }, 700);
    }, 1000);  
}
//מזיז מעטפה למיקום הבא אח"כ שולח לבדיקת תנאי ופעילות בהתאם 

isEnvelopeMailBoxMatch() {
  if (this.targetLocation.id === this.currentWord.mailboxId) {
    this.succussed()
  } 
  else {
    this.countOfTempotTry++
    this.envelopeStyle = this.animationS.envelopeReturnToHand(this.targetLocation)

    if(this.countOfTempotTry>=3){
      if(this.countOfWord>14)
       this.audioS.playNextWord();
    
     this.countOfTempotTry =0;
     this.goToNextWord();
    }
    else
     this.audioS.playAudioTracksOfFail();
  }
}
// בדיקת תנאי התאמה - מעטפה לתיבה, שליחה לפונ בהתאם למצב

goToNextWord(){
  if(this.countOfWord >= 10 || this.countOfSuccess >= 10){
      this.animationS.postmanBack();
      this.animationS.envelopeBack();
      this.gameOver();
  }
  else
    this.getCurrentWord();

  this.postmanTarget =this.animationS.postmanBack();
  this.envelopeStyle = this.animationS.envelopeBack();
}
// מעבר למילה הבאה

succussed(){
  this.countOfTempotTry = 0
    this.countOfSuccess++
    this.envelopeStyle = this.animationS.envelopeIntoMailbox(this.targetLocation)
    this.audioS.setAudioOfSuccess();
    setTimeout(() => {
      this.goToNextWord();
    }, 800);
}
//מנהל מצב של הצלחה - מבחינת ניקוד , נראות וצליל
 
getColorClass(value: number): string {
    return PROGRESS_COLORS[Math.min(value, 10)];
}
// אחראי על סרגל התקדמות

gameOver(){
  this.audioS.puseBackgroundMusic();
  this.getFinalScore();
  this.goSetSession();
  this.isGameOver = true
  this.audioS.playApplause()
}
// כשהמשחק נגמר - ציון סופי, מאפס מונים,משנה מצב - הופך תצוגה

getFinalScore(){
  this.score = (this.countOfSuccess *10);

  if (this.score === 100) {
      this.feedback = 'מצוין!! אתה חזק!!!';
    } else if (this.score >= 90) {
      this.feedback = '!כל הכבוד!! ידעת מעולה';
    } else if (this.score >= 70) {
      this.feedback = 'יפה מאד!! עבודה טובה!!';
    } else {
      this.feedback = 'כל הכבוד! כדאי לך לבוא איתי לסבוב נוסף';
    }
}
// מתאים תגובה לציון

resetCounters(){
  this.countOfSuccess = 0;
  this.countOfTempotTry = 0;
  this.countOfWord = 0;
  this.startTimeStage = null;
  this.endTimeStage = null;
  this.score = 0;
  this.feedback = '';
}
// מאפס מונים אחרי משחק

playAgain(){
  this.audioS.pauseApplause(); 
  this.audioS.playBackgroundMusic();
  this.resetCounters();
  this.currentStage = 1;
  this.isGameOver = false;
  this.startTimeStage = new Date();
  this.getCurrentWord();
}
// אמור לנתב שוב לאותה קומפ כדי להתחיל מתחילה

goToPreviousPage(){
  this.audioS.pauseApplause();
  this.resetCounters();
  this.routingService.goToPreviousUrl();
}
// מנתב לדף הקודם

updateStage(){
  this.currentStage = 2;
  this.audioS.pauseApplause();
  this.audioS.playBackgroundMusic();
  this.isGameOver = false ;
  this.resetCounters();
  this.startTimeStage = new Date();
  this.getCurrentWord();
}
// מעביר לשלב הבא

openNote(){
  this.showNote = this.animationS.showNote();
}
// תצוגת פתק

saveTextWord(){
  this.showNote = this.animationS.closeNote();
  if(this.noteText == this.currentWord.wordText){
    this.wordFromNote = this.noteText;
    this.noteText = '';
  }
  else{
    this.noteText = '';
    setTimeout(() => {
      this.showNote = this.animationS.showNote();
    }, 900);}
}
// בדיקת התאמה למילה ושליחה לתיבה

goSetSession(){
  this.endTimeStage= new Date();
  
  const playSession:PlaySessions={
    Score:this.score,
    EndTime:this.endTimeStage,  
    StartTime: this.startTimeStage,
    GameId:this.gameId
    }

  this.playSessionS.setPlaySessionsDTO(playSession);
}
  
ngOnDestroy(): void {
  this.audioS.puseBackgroundMusic();
}

}
