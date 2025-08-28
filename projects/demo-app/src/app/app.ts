import { SharedStorageService } from './../../../ngx-shared-storage/src/lib/shared-storage.service';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfilePageComponent } from './profile/profile-page/profile-page.component';
import { tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProfilePageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('demo-app');
  
}
