import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastromaquinas',
  imports: [],
  templateUrl: './cadastromaquinas.html',
  styleUrl: './cadastromaquinas.css',
})
export class Cadastromaquinas {

 maquinas : Maquina[] = [];

  constructor (private http : HttpClient) {}

  ngOnInit(): void {
    this.http.get<Maquina[]>("http://localhost:4200/api/cadastromaquinas")
    .subscribe((maquinas) => this.maquinas = maquinas);
  }

}
