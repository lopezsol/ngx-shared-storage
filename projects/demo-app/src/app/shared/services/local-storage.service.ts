import { inject, Injectable } from '@angular/core';
import { SharedStorageService } from 'ngx-shared-storage';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  sharedStorage = inject(SharedStorageService);

  constructor() { }

}
