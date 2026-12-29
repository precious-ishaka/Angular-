import { Routes } from '@angular/router';
import { userComponent } from './user/user';
import { DataComponent } from './Data/data';
import { videoComponent } from './video/video';
import { LoginCom } from './Login/login';

export const routes: Routes = [
    {path:"user", component: userComponent},
    {path: "data",component: DataComponent },
    {path:"video", component:videoComponent},
    {path:"login", component:LoginCom}
];
