import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GetTokenService {

  constructor() { }

  getToken(){
    let token: string | null = null;

    for (let key in sessionStorage) {
      if (key.includes("Token_")) {
          token = sessionStorage.getItem(key);
          break; 
      }
    }
    return token;
  }
  
   isToken(): boolean {
    const token = this.getToken();
    return token !== null && token !== undefined && token !== '';
  }

  isManager(): boolean {
    for (let key in sessionStorage) {
        if (key === "Token_Manager") {
            return true;
        }
    }
    return false;
  }


 
  getCurrentPlayerId():number{
  const token = this.getToken();
   if (token) {
   const payload = token.split('.')[1]; 
   const decodedPayload = JSON.parse(atob(payload));

   const playerId = decodedPayload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
   return playerId;
  }
   return 0;
 }

 getCurrentPlayerName(): string {
    const token = this.getToken();
    if (token) {
        const payload = token.split('.')[1]; 
        const decodedPayload = JSON.parse(atob(payload));

        const playerName = decodedPayload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
        return playerName || '';
    }
    return '';
}

}
