import { Component } from '@angular/core';
import { UserProfile } from '../user-profile/user-profile';
import { ListAmis } from '../list-amis/list-amis';
import { Notifications } from '../notifications/notifications';
import { ListConf } from '../list-conf/list-conf';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [UserProfile, ListAmis, Notifications, ListConf],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}
