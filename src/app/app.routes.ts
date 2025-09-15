import { Routes } from '@angular/router';
import { LandingPageComponent } from './game-lomde/landing-page/landing-page.component';
import { LoginComponent } from './game-lomde/login/login.component';
import { RegistrationComponent } from './game-lomde/registration/registration.component';
import { FreeGameComponent } from './game-lomde/free-game/free-game.component';
import { SubscriptionPackagesComponent } from './game-lomde/subscription-packages/subscription-packages.component';
import { HomePageComponent } from './game-lomde/show-games/home-page/home-page.component';
import { AddPlayerComponent } from './adding-player/add-player/add-player.component';
import { adminAcsessGuard } from './Guards/admin-acsess.guard';
import { SetManagerPasswordComponent } from './game-lomde/set-manager-password/set-manager-password.component';
import { MangerPasswordVerificationComponent } from './game-lomde/manger-password-verification/manger-password-verification.component';
import { subscriptionPackagesAcsessGuard } from './Guards/subscription-packages-acsess.guard';
import { packageCanDeactivateGuardGuard } from './Guards/package-can-deactivate-guard.guard';
import { PlayerGameAccessComponent } from './adding-player/player-game-access/player-game-access.component';
import { AdditionalPermissionsComponent } from './adding-player/additional-permissions/additional-permissions.component';
import { PlayersBoardComponent } from './game-lomde/players-board/players-board.component';
import { MainPostmanGameComponent } from './postman/main-postman-game/main-postman-game.component';
import { InstructionsComponent } from './postman/instructions/instructions.component';
import { InformationForParentsComponent } from './game-lomde/information-for-parents/information-for-parents.component';
import { ShowChildrenComponent } from './game-lomde/show-games/show-children/show-children.component';
import { informationGuardGuard } from './Guards/information-guard.guard';

export const routes: Routes = [
    {path:'',component:LandingPageComponent},
    {path:'Login',component:LoginComponent},
    {path:'Registration/:type',component:RegistrationComponent},
    {path:'Free-game',component:FreeGameComponent},
    {path:'Subscription-packages',component:SubscriptionPackagesComponent,canActivate:[subscriptionPackagesAcsessGuard],canDeactivate:[packageCanDeactivateGuardGuard]},
    {path:'Home-Page',component:HomePageComponent},
    {path:'Set-Manager-Password',component:SetManagerPasswordComponent},
    {path:'Manger-Password-Verification',component:MangerPasswordVerificationComponent},
    //  ,canActivate:[adminAcsessGuard] שייך להוספת שחקן
    {path:'Add-Player',component:AddPlayerComponent},
    {path:'Players-Board',component:PlayersBoardComponent},
    {path:'InformationForParents',component:InformationForParentsComponent,canActivate:[informationGuardGuard]},
    {path: 'Home-Page', component: HomePageComponent},
    {path: 'children/:gameId',component:ShowChildrenComponent},   
    {path: 'postman/:gameId',component:MainPostmanGameComponent}
]


