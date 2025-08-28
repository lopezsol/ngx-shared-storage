import { Component, inject, signal } from '@angular/core';


export interface User {
  id: number;
  name: string;
}

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  user = signal<User | null>(null);

  ngOnInit() {
    // Guardar usuario
    this.sharedStorage.setItem('user', { id: 1, name: 'Sol' });
    // Escuchar cambios del usuario
    this.sharedStorage.getItemObservable('user').subscribe((user: any) => {
      this.user.set(user);
      console.log('Home - Usuario actualizado: ', user);
    });

    // this.sharedStorage
    //   .getItemObservable('user')
    //   .pipe(
    //     tap(() => console.log('emitió un valor')),
    //     takeUntilDestroyed()
    //   )
    //   .subscribe();
  }

  // Leer usuario actual
  // user = this.sharedStorage.getItemValue('user');
}
