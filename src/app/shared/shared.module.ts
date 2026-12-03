import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { LoginRequiredPopupComponent } from './components/login-required-popup/login-required-popup.component';
import { MiniPlayerComponent } from './components/mini-player/mini-player.component';
import { TrackItemComponent } from './components/track-item/track-item.component';
import { DurationPipe } from './pipes/duration.pipe';

@NgModule({
  declarations: [LoginRequiredPopupComponent, MiniPlayerComponent, TrackItemComponent, DurationPipe],
  imports: [CommonModule, IonicModule, RouterModule],
  exports: [
    LoginRequiredPopupComponent,
    MiniPlayerComponent,
    TrackItemComponent,
    DurationPipe,
    CommonModule,
    IonicModule
  ]
})
export class SharedModule {}
