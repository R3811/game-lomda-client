import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { GetTokenService } from '../get-token.service';
import { Words, WordsWithMailboxId } from '../../interfaces/postmanGame/words';

@Injectable({
  providedIn: 'root'
})
export class PostManService {

 constructor(private http:HttpClient,private tokenService:GetTokenService) { }
 postmanUrl = `https://localhost:7174/api/PostMan`; 
 words: WordsWithMailboxId[] =[];
 usedWords: Set<WordsWithMailboxId> = new Set();
 availableWords : WordsWithMailboxId[] =[];

  getMailboxesId():Observable<number[]>{
     const token = this.tokenService.getToken(); 
     const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`});
       
    return this.http.get<number[]>(`${this.postmanUrl}/Mail-Boxes`,{ headers })
  }
  
  getWords():Observable<WordsWithMailboxId[]>{
    const token = this.tokenService.getToken();
    const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`});

    return this.http.get<WordsWithMailboxId[]>(`${this.postmanUrl}/Words`,{headers})
    .pipe(
      tap(data =>{
        this.words = data
        this.availableWords = data
      }
    ));    
  }

  getRandomWord():WordsWithMailboxId{
    if(this.usedWords.size === this.words.length){
      this.usedWords.clear();
    }
     
    let randomWord: WordsWithMailboxId;
    do {
        randomWord = this.randomWord(this.words)
    } while (this.usedWords.has(randomWord));
  
    this.usedWords.add(randomWord);
    return randomWord;
  }
  
  randomWord(arry:any):any{
    const randomIndex = Math.floor(Math.random() * this.words.length);
    const randomWord = arry[randomIndex];
    return randomWord;
  }
  
  getWordForMailbox(currentWord:string):string{
     
   if(this.availableWords.length > (this.words.length -4)){
    let randomWord:WordsWithMailboxId
    do{
       randomWord = this.randomWord(this.availableWords) 
    }while(randomWord.wordText === currentWord) 
    
    const index = this.availableWords.indexOf(randomWord);
    this.availableWords.splice(index, 1);
    return randomWord.wordText
   }
   this.availableWords = this.words;
   return ''
 }
}
