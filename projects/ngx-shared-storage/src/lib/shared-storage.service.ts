// import { Injectable } from '@angular/core';
// import { BehaviorSubject, Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root', // o bien exportar desde el módulo de la lib
// })
// export class SharedStorageService {
//   private storage = new Map<string, BehaviorSubject<any>>();
//   constructor() {
//     console.log('SharedStorageService creado!');
//   }

//   /** Setea un valor en la "storage" */
//   setItem<T>(key: string, value: T): void {
//     if (!this.storage.has(key)) {
//       this.storage.set(key, new BehaviorSubject<T>(value));
//     } else {
//       this.storage.get(key)?.next(value);
//     }
//   }

//   /** Obtiene el valor actual de la key */
//   getItemValue<T>(key: string): T | undefined {
//     return this.storage.get(key)?.getValue();
//   }

//   /** Devuelve observable para escuchar cambios de una key */
//   getItemObservable<T>(key: string): Observable<T> {
//     if (!this.storage.has(key)) {
//       // inicializamos con undefined si no existe
//       this.storage.set(key, new BehaviorSubject<T>(undefined as unknown as T));
//     }
//     return this.storage.get(key)!.asObservable();
//   }
// }

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// Variable global para mantener una única instancia
let globalStorageInstance: Map<string, BehaviorSubject<any>> | null = null;

@Injectable({
  providedIn: 'root'
})
export class SharedStorageService {
  private storage: Map<string, BehaviorSubject<any>>;

  constructor() {
    // Si ya existe una instancia global, la reutilizamos
    if (globalStorageInstance) {
      this.storage = globalStorageInstance;
      console.log('SharedStorageService reutilizando instancia existente');
    } else {
      // Si no existe, creamos una nueva y la guardamos globalmente
      this.storage = new Map<string, BehaviorSubject<any>>();
      globalStorageInstance = this.storage;
      console.log('SharedStorageService creando nueva instancia');
    }
  }

  /** Setea un valor en la "storage" */
  setItem<T>(key: string, value: T): void {
    if (!this.storage.has(key)) {
      this.storage.set(key, new BehaviorSubject<T>(value));
      console.log(`SharedStorageService: Creando nueva key '${key}' con valor:`, value);
    } else {
      this.storage.get(key)?.next(value);
      console.log(`SharedStorageService: Actualizando key '${key}' con valor:`, value);
    }
  }

  /** Obtiene el valor actual de la key */
  getItemValue<T>(key: string): T | undefined {
    const value = this.storage.get(key)?.getValue();
    console.log(`SharedStorageService: Obteniendo valor de '${key}':`, value);
    return value;
  }

  /** Devuelve observable para escuchar cambios de una key */
  getItemObservable<T>(key: string): Observable<T> {
    if (!this.storage.has(key)) {
      // inicializamos con undefined si no existe
      this.storage.set(key, new BehaviorSubject<T>(undefined as unknown as T));
      console.log(`SharedStorageService: Creando observable para key '${key}'`);
    }
    return this.storage.get(key)!.asObservable();
  }

  /** Método de debugging para ver todas las keys */
  getAllKeys(): string[] {
    return Array.from(this.storage.keys());
  }

  /** Método para limpiar todo el storage */
  clear(): void {
    this.storage.clear();
    console.log('SharedStorageService: Storage limpiado');
  }
}