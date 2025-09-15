import { ChangeDetectorRef, Injectable } from '@angular/core';
import { TargetLocation } from '../../interfaces/postmanGame/target-location';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {

  constructor() { }

  postmanWalk(targetLocation:TargetLocation){
    const postmanTarget = (targetLocation.left / window.innerWidth * 100 - 6)+'%';
    return postmanTarget;
  }

  envelopeFirsMove(targetLocation:TargetLocation){
    const envelopeFirsMove = (parseFloat(this.postmanWalk(targetLocation)) + 8) + '%';
    return envelopeFirsMove;
  }
   
 envelopeOnMailbox(targetLocation: TargetLocation){
    return {
      left: (targetLocation.left / window.innerWidth * 100 + 6.25) + '%',
      bottom: (targetLocation.top / window.innerWidth * 100 - 1) + '%',
      transform: 'rotate(85deg)',
      opacity: ''
    };
  }
  
  envelopeReturnToHand(targetLocation:TargetLocation){
    return {
      left:  this.envelopeFirsMove(targetLocation),
      bottom: '',
      transform: '',
      opacity: ''
    }
  }

  postmanBack(){
    const postmanTarget = '';
    return postmanTarget;
  }
  
  envelopeBack(){
    return{
        left: '',  
        bottom: '',
        transform: 'rotate(0deg)',
        opacity: ''
    };
  }

  envelopeIntoMailbox(targetLocation:TargetLocation){
    return{
        left: (targetLocation.left / window.innerWidth * 100 + 5.5) + '%',  
        bottom: (targetLocation.top / window.innerWidth * 100 - 10) + '%',
        transform: 'rotate(85deg)',
        opacity: '0'
    }; 
  }

  showNote(){
    const noteWidth = (window.innerWidth * 0.35) + 'px';
    const noteOpacity = '1'
    return {
      width:noteWidth,
      opacity:noteOpacity
    }
  }

  closeNote(){
    return {
      width:'',
      opacity:''
    }
  }

}
