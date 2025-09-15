import { Component, OnInit } from '@angular/core';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { SetPlayerService } from '../../Services/set-player.service';
import { PlayerToGetWithAge } from '../../interfaces/game-lomda/player';
import { PlaySessionService } from '../../Services/play-session.service';
import { GraphServiceService } from '../../Services/graph-service.service';
import { ChartConfiguration, ChartData } from 'chart.js';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-information-for-parents',
  imports: [BaseChartDirective],           
  providers: [provideCharts(withDefaultRegisterables())],
  templateUrl: './information-for-parents.component.html',
  styleUrl: './information-for-parents.component.scss'
})
export class InformationForParentsComponent implements OnInit{
  constructor(private playerService:SetPlayerService,private playSessionS:PlaySessionService,
  private graphS:GraphServiceService){}
  playerSessionsChartData!: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[]; };
  avgDurationChartData!:{labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[];};
  dailyActivityChartData!:{labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[];};
  speedVsScoreChartData!:{labels: string[]; datasets: {data:number[]; backgroundColor: string[]; }[];};
  playersByUserId :PlayerToGetWithAge[]=[]

 ngOnInit(): void {
  this.loadPlayersAndPlaySessions();
  }
   
 private loadPlayersAndPlaySessions(): void {
   
  this.playSessionS.getAllPlaySessionByUserId().subscribe((playSessions) => {
    this.graphS.setPlaySessionsByUserId(playSessions);
    this.playerSessionsChartData = this.graphS.getPlayerSessionsCountChart();
    this.avgDurationChartData = this.graphS.getAvgDurationChartData();
    this.dailyActivityChartData = this.graphS.getDailyActivityChartData();
    this.speedVsScoreChartData = this.graphS.avgOfMarkOfRoot();
  });
  
  this.playerService.getPlayersByUserId().subscribe(data => {
    this.playersByUserId = data;
  });
  
  }
  
  onPlayerClick(playerId:number) {
    this.playerSessionsChartData = this.graphS.getPlayCountByGame(playerId);
    this.avgDurationChartData = this.graphS.avgOfMarkOfRoot(playerId);  
    this.dailyActivityChartData = this.graphS.getDailyActivityChartData(playerId);
    this.speedVsScoreChartData = this.graphS.getPlayerActivitiesCountByHour(playerId);
  }
  
exportExcle() {
  // Player Sessions
  const playerSessionsData = this.playerSessionsChartData.labels.map((label, i) => ({
    Player: label,
    GamesCount: this.playerSessionsChartData.datasets[0].data[i]
  }));

  // Average Duration
  const avgDurationData = this.avgDurationChartData.labels.map((label, i) => ({
    Game: label,
    AvgDurationSeconds: this.avgDurationChartData.datasets[0].data[i]
  }));

  // Daily Activity
  const dailyActivityData = this.dailyActivityChartData.labels.map((label, i) => ({
    Date: label,
    Sessions: this.dailyActivityChartData.datasets[0].data[i]
  }));

  // Speed vs Score
  const speedVsScoreData = this.speedVsScoreChartData.labels.map((label, i) => ({
    Category: label,
    AvgScore: this.speedVsScoreChartData.datasets[0].data[i]
  }));

  const workbook: XLSX.WorkBook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(playerSessionsData),
    'Player Sessions'
  );
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(avgDurationData),
    'Average Duration'
  );
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(dailyActivityData),
    'Daily Activity'
  );
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(speedVsScoreData),
    'Speed vs Score'
  );

  const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const data: Blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
  });
  saveAs(data, `game-lomda.xlsx`);
}

}
