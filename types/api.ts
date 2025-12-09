// Tipos baseados no swagger.json da API CADUNICO

export interface DomicilioDTO {
  codigo?: number;
  descricao?: string;
}

export interface FaixaRendaDTO {
  codigo?: number;
  descricao?: string;
}

export interface GrupoTradicionalDTO {
  codigo?: number;
  descricao?: string;
}

export interface MunicipioDTO {
  codigoMunicipioIbge?: string;
  nomeMunicipio?: string;
  siglaUf?: string;
}

export interface RacaCorDTO {
  codigo?: number;
  descricao?: string;
}

export interface SexoDTO {
  codigo?: number;
  descricao?: string;
}

export interface DadosSensiveisSGDDTO {
  dataUltimaAtualizacao?: string;
  pessoaCadastrada?: boolean;
  cadastroAtualizado?: boolean;
  faixaRendaFamiliarPerCapita?: FaixaRendaDTO;
  faixaRendaFamiliarTotal?: FaixaRendaDTO;
  municipio?: MunicipioDTO;
  caracteristicasLocalDomicilio?: DomicilioDTO;
  idade?: number;
  familiaBeneficiariaPBF?: boolean;
  sexo?: SexoDTO;
  racaCor?: RacaCorDTO;
  gpte?: GrupoTradicionalDTO[];
  quantidadePessoasFamilia?: number;
}

export interface ApiHeaders {
  'X-Consumer-Id': string;
  'X-Consumer-Id-Type': string;
  'X-Authorization-Id': string;
  'X-Authorization-Id-Type': string;
  'X-Subject-Id'?: string;
  'X-Subject-Id-Type'?: string;
}

export type SearchType = 'cpf' | 'nis';

