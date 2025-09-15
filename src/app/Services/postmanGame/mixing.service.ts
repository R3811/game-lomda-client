import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MixingService {

  constructor() { }
  countNumOfMix: number =0;

mixRandomWord(word: string): string {
  const lettersArray = word.split('');

  if(this.countNumOfMix === 4)
    this.countNumOfMix = 1;

  if (lettersArray.length <= 4 && this.countNumOfMix === 3) {
    const randomIndex = Math.floor(Math.random() * lettersArray.length);
    const hebrewAlphabet = [...Array(27)].map((_, i) => String.fromCharCode(1488 + i));
    const randomChar = hebrewAlphabet[Math.floor(Math.random() * hebrewAlphabet.length)];
    lettersArray[randomIndex] = randomChar;
  }
  
  let mixedLetters;
  do {
    mixedLetters = this.mixArray(lettersArray);
  } while (mixedLetters.join('') === word);
  
  this.countNumOfMix++;
  
  return mixedLetters.join('');
}

mixArray(array: string[]): string[] {
  const result: string[] = [];
  
  while (array.length > 0) {
    const randomIndex = Math.floor(Math.random() * array.length);
    result.push(array[randomIndex]);
    array.splice(randomIndex, 1); 
  }
  return result;
}
}
