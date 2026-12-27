import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { NotFound } from './pages/not-found/not-found';
import { UserProfile } from './pages/user-profile/user-profile';
import { ListAmis } from './pages/list-amis/list-amis';
import { DetailConference } from './pages/detail-conference/detail-conference';
import { Organizers } from './pages/organizers/organizers';

export const routes: Routes = [
   {path:"home", component: Home},
   {path:"list-conf", component: ListConf},
      {path:"user-profile", component: UserProfile},
   {path:"list-amis", component: ListAmis},
      {path:"conference/:id", component:DetailConference},
   {path:"organizers", component: Organizers},
   {path:"", redirectTo:"home", pathMatch:"full"},
   {path:"**", component:NotFound}

];


