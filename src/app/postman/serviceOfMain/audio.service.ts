import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {

  constructor() { }
  audioTracksOfSuccess = [
    new Audio('assets/audio/postman-game/complement a.mp3'),
    new Audio('assets/audio/postman-game/complement b.mp3'),
    new Audio('assets/audio/postman-game/complement c.mp3')
  ];
  audioTracksOfFail=[
    new Audio('assets/audio/postman-game/wrong_1.mp3'),
    new Audio('assets/audio/postman-game/wrong_2.mp3')
  ];
  instructions!: HTMLAudioElement;
  nextWord!:HTMLAudioElement;
  applauseAudio!:HTMLAudioElement;
  backgroundMusic!: HTMLAudioElement;
   
  playInstructions() {
    this.instructions = new Audio('assets/audio/postman-game/instruction-game.mp3');
    this.instructions.play();
  }
  
  puseInstructions(){
    this.instructions.pause();
    this.instructions.currentTime = 0; 
  }

 setAudioOfSuccess(){
    let lastPlayedIndex;
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * this.audioTracksOfSuccess.length);
    } while (randomIndex === lastPlayedIndex);

    lastPlayedIndex = randomIndex;
    this.audioTracksOfSuccess[randomIndex].volume = 1;
    this.audioTracksOfSuccess[randomIndex].play();
  }

  playAudioTracksOfFail(){
   let firstIndex = 0;
   let secondIndex = 1;

   let randomIndex = Math.random() < 0.5 ? firstIndex : secondIndex;
   this.audioTracksOfFail[randomIndex].volume = 1; 
   this.audioTracksOfFail[randomIndex].play();
 
  }

  playNextWord(){
    this.nextWord = new Audio('assets/audio/postman-game/next-word.mp3');
    this.nextWord.volume = 1;
    this.nextWord.play();
  }

  playApplause(){
    this.applauseAudio = new Audio('assets/audio/postman-game/applause.mp3');
    this.applauseAudio.play();
  }

  pauseApplause(){
    this.applauseAudio.pause();
  }

  playBackgroundMusic() {
    this.backgroundMusic = new Audio('assets/audio/postman-game/Summer Mood.mp3');
    this.backgroundMusic.loop = true;
    this.backgroundMusic.volume = 0.1; 
    this.backgroundMusic.play();
  }

  puseBackgroundMusic() {
    this.backgroundMusic.pause();
    this.backgroundMusic.currentTime = 0;
  }
  
  playAudioWord(audioPath: string): void {
    const audio = new Audio(audioPath);
    audio.volume = 1;
    audio.play().catch(error => {
        console.error("Error playing audio:", error);
   });
 }
}
