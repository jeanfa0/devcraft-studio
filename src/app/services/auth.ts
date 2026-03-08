// src/app/services/auth.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { auth, db } from '../firebase.config';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private _isLoggedIn = new BehaviorSubject<boolean>(false);
  private _usuario = new BehaviorSubject<any>(null);

  constructor(private router: Router) {
    // Escucha cambios de sesión en tiempo real
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        const datos = await this.cargarPerfil(user.uid);
        this._usuario.next(datos);
        this._isLoggedIn.next(true);
      } else {
        this._usuario.next(null);
        this._isLoggedIn.next(false);
      }
    });
  }

  // ── REGISTRO ──────────────────────────────────────
  async register(datos: {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
  }): Promise<void> {
    const { nombre, apellido, email, password } = datos;

    // 1. Crear usuario en Firebase Auth
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    // 2. Guardar perfil en Firestore colección "usuarios"
    await setDoc(doc(db, 'usuarios', cred.user.uid), {
      uid: cred.user.uid,
      nombre,
      apellido,
      email,
      rol: 'usuario',
      createdAt: new Date().toISOString()
    });
  }

  // ── LOGIN ──────────────────────────────────────────
  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(auth, email, password);
  }

  // ── LOGOUT ────────────────────────────────────────
  async logout(): Promise<void> {
    await signOut(auth);
    this.router.navigate(['/login']);
  }

  // ── CARGAR PERFIL DESDE FIRESTORE ─────────────────
  private async cargarPerfil(uid: string): Promise<any> {
    const snap = await getDoc(doc(db, 'usuarios', uid));
    return snap.exists() ? snap.data() : null;
  }

  // ── GETTERS ───────────────────────────────────────
  isLoggedIn(): boolean {
    return this._isLoggedIn.value;
  }

  getUsuario(): any {
    return this._usuario.value;
  }

  get usuario$() {
    return this._usuario.asObservable();
  }

  get isLoggedIn$() {
    return this._isLoggedIn.asObservable();
  }
}