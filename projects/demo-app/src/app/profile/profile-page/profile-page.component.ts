import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';


export interface User {
  id: number;
  name: string;
}

@Component({
  selector: 'app-profile-page',
  imports: [],
  styleUrl: './profile-page.component.css',
  templateUrl: './profile-page.html',
})
export class ProfilePageComponent {
  user = signal<User | null>(null);

  ngOnInit() {
    // Leer usuario actual
    this.sharedStorage.getItemObservable('user').subscribe((user: any) => {
      this.user.set(user);
      console.log('Profile- Usuario obtenido: ', user);
    });

    // const user = this.sharedStorage.getItemValue('user');
    // console.log('Profile- Usuario obtenido, ', this.user());

  }

  edit() {
    this.sharedStorage.setItem('user', { id: 1, name: 'Sol López' });
  }
}
