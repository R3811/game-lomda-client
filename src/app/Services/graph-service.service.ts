import { Injectable } from '@angular/core';
import { GetPlaySessionsDTO } from '../interfaces/game-lomda/play-sessions';
import { ChartData } from 'chart.js';

@Injectable({
  providedIn: 'root'
})
export class GraphServiceService {

  constructor() { }
  playSessions:GetPlaySessionsDTO[]=[];
  backGroundColor=['#007bff','#20c997','#28a745','#90ee90','#a6d608','#ffc107','#ffb347','#fd7e14','#dc3545','#8B0000']
  
  setPlaySessionsByUserId(playSessions:GetPlaySessionsDTO[]): void {
    this.playSessions = playSessions;
  }
   
getPlayerSessionsCountChart(){
    const sessionsCount: { [playerName: string]: number } = {};

    this.playSessions.forEach(session => {
      const name = session.playerName;
      if (!sessionsCount[name]) {
        sessionsCount[name] = 0;
      }
      sessionsCount[name]++;
    });

    const labels = Object.keys(sessionsCount);
    const data = Object.values(sessionsCount);

    return {
      labels,
      datasets: [{
        label:'מספר משחקים',
        data:data,
        backgroundColor: labels.map(
          (_, i) => this.backGroundColor[i % this.backGroundColor.length]
        )
      }]
    };
}

getAvgDurationChartData() {
  const durationCount: { [gameName: string]: number } = {};
  const durationSum: { [gameName: string]: number } = {};

  const parseDuration = (duration: string | null) => {
    if (!duration) return 0;
    const parts = duration.split(':').map(Number);
    if (parts.length === 3) return parts[0]*3600 + parts[1]*60 + parts[2];
    if (parts.length === 2) return parts[0]*60 + parts[1];
    return parts[0];
  };

  this.playSessions.forEach(session => {
    const gameName = session.currentGameName;
    const duration = parseDuration(session.duration);

    if (!durationCount[gameName]) {
      durationCount[gameName] = 0;
      durationSum[gameName] = 0;
    }

    durationCount[gameName]++;
    durationSum[gameName] += duration;
  });

  const labels = Object.keys(durationCount);
  const avgDurationSeconds = labels.map(gameName => durationSum[gameName] / durationCount[gameName]);

  return {
    labels,
    datasets: [{
      label: 'ממוצע זמן משחק',
      data: avgDurationSeconds,
      backgroundColor: labels.map((_, i) => this.backGroundColor[i % this.backGroundColor.length])
    }]
  };
}
        
getDailyActivityChartData(playerId?:number){
    const dailySessions: { [date: string]: number } = {};
    let playerSessions = []
  if(playerId)
    playerSessions = this.playSessions.filter(session => session.playerId === playerId);
  else
  playerSessions = this.playSessions

   playerSessions.forEach(session => {
        const activityDate = session.activityDate;

        if (!dailySessions[activityDate]) {
            dailySessions[activityDate] = 0;
        }

        dailySessions[activityDate]++;
    });

    const labels = Object.keys(dailySessions);
    const data = labels.map(date => dailySessions[date]);

    return {
        labels,
        datasets: [{
          data:data,
          backgroundColor: labels.map((_, i) => this.backGroundColor[i % this.backGroundColor.length])
        }]
    };
}

avgOfMarkOfRoot(playerId?:number) {
  const scoresMap: { [key: string]: number[] } = {};
  let playerSessions = []
  if(playerId)
    playerSessions = this.playSessions.filter(session => session.playerId === playerId);
  else
  playerSessions = this.playSessions

  playerSessions.forEach(session => {
    const rootGameName = session.rootGameName;
    if (!scoresMap[rootGameName]) {
      scoresMap[rootGameName] = [];
    }
    scoresMap[rootGameName].push(session.score);
  });


  const labels = Object.keys(scoresMap);
  const data = labels.map(label => {
    const scores = scoresMap[label];
    const averageScore = scores.reduce((acc, score) => acc + score, 0) / scores.length;
    return averageScore;
  });

  const categoryChartData = {
    labels: labels,
    datasets: [{
      label:'ממוצע ציונים לתחום',
      data: data,
      backgroundColor: labels.map((_, index) => this.backGroundColor[index % this.backGroundColor.length]),
    }],
  };
  
  return categoryChartData;
}

getPlayCountByGame(playerId: number) {
  const gameCountMap: { [key: string]: number } = {};
  const playerSessions = this.playSessions.filter(session => session.playerId === playerId);

  playerSessions.forEach(session => {
    const gameName = session.currentGameName;
    if (!gameCountMap[gameName]) gameCountMap[gameName] = 0;
    gameCountMap[gameName]++;
  });

  const labels: string[] = Object.keys(gameCountMap);
  const countData: number[] = Object.values(gameCountMap);

  return {
    labels,
    datasets: [{
      label: 'מספר הפעמים ששוחק המשחק',
      data: countData,
      backgroundColor: labels.map((_, index) => this.backGroundColor[index % this.backGroundColor.length]),
    }]
  };
}

getPlayerActivitiesCountByHour(playerId: number){
  const hourCountMap: { [hour: string]: number } = {};
  const playerSessions = this.playSessions.filter(s => s.playerId === playerId);

  playerSessions.forEach(session => {
    if (session.startTime) {
      const date = new Date(session.startTime);
      if (!isNaN(date.getTime())) {
        const hour = date.getHours().toString();
        
        if (!hourCountMap[hour]) hourCountMap[hour] = 0;
        hourCountMap[hour]++;
      }
    }
  });

  const labels: string[] = [];
  const data: number[] = [];

  for (let hour = 0; hour < 24; hour++) {
    const hourStr = hour.toString();
    labels.push(hourStr);
    data.push(hourCountMap[hourStr] || 0);
  }

  return {
    labels,
    datasets: [
    {
      label: 'מספר סשנים לפי שעה',
      data,
      borderColor: '#007bff', 
      backgroundColor: labels.map((_, index) => this.backGroundColor[index % this.backGroundColor.length]),
      fill: false,
      tension: 0.3,
    },
  ]
  };
}


}







