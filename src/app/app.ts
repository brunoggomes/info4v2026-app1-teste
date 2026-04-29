import { Component, signal } from '@angular/core';
import { TituloPrincipal } from './titulo-principal/titulo-principal';
import { Disciplina } from './disciplina';

@Component({
  selector: 'app-root',
  imports: [TituloPrincipal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  protected readonly disciplinas: Disciplina[] = []
  protected temDisciplinas = signal(false) 

  constructor() {
    this.disciplinas = [
      { nome: "PPI", docente: "Bruno", ch: 120 },
      { nome: "Espanhol", docente: "Erika", ch: 90 },
      { nome: "Biologia", docente: "Andréa", ch: 90 },
      { nome: "PDS", docente: "Álvaro", ch: 60 },
      { nome: "SOR", docente: "Rodrigo", ch: 120 },
      { nome: "Português", docente: "Regina", ch: 120 }
    ]

    this.temDisciplinas.set(true)
  }
}
