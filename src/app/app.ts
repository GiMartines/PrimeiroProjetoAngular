import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CarroService } from './carro';
import { ICarro } from './ICarros';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-angular');

  constructor(private carroService: CarroService) { }

  obterTodosCarros() {
    this.carroService.obterTodosCarros().subscribe(carros => console.log(carros));
  }

  obterSomenteUm() {
    this.carroService.obterPorId(4).subscribe(carros => console.log(carros));
  }

  adicionarCarro() {
    const carro: ICarro = {
      nome: "Uno",
      marca: "Fiat"
    }

    this.carroService.adicionar(carro).subscribe({
      next: (carro) => {
        console.log('Adicionado', carro);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  atualizarCarro() {
    const carro: ICarro = {
      id: 4,
      nome: "Fusca",
      marca: "Volkswagen"
    }

    this.carroService.atualizar(carro).subscribe({
      next: (carro) => {
        console.log('Atualizado', carro);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  remover(){
    this.carroService.delete(5).subscribe({
      next: (carro) => {
        console.log('Removido', carro);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}
