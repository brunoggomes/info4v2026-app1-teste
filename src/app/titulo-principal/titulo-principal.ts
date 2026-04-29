import { Component } from '@angular/core';

@Component({
  selector: 'app-titulo-principal',
  imports: [],
  templateUrl: './titulo-principal.html',
  styleUrl: './titulo-principal.scss',
})
export class TituloPrincipal {
  protected readonly nomeTurma = 'Info 4V';
  protected readonly anoTurma = 2026
}
