import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICarro } from './ICarros';
import { API_PATH } from '../environments/environment';
import id from '@angular/common/locales/id';

@Injectable({
  providedIn: 'root',
})
export class CarroService {
  constructor(private httpClient : HttpClient){}

  obterTodosCarros(){
    return this.httpClient.get<ICarro[]>(`${API_PATH}carros`);
  }

  obterPorId(id: number){
    return this.httpClient.get<ICarro>(`${API_PATH}carros/${id}`);
  }

  adicionar(carro: ICarro){
    return this.httpClient.post<ICarro>(`${API_PATH}carros`, carro);
  }

  atualizar(carro : ICarro){
    return this.httpClient.put<ICarro>(`${API_PATH}carros/${carro.id}`, carro);
  }

  delete(carroId: number){
    return this.httpClient.delete<void>(`${API_PATH}carros/${carroId}`);
  }

}
