import { DadosSensiveisSGDDTO, ApiHeaders, SearchType } from '../types/api';

// Configuração da API
const API_CONFIG = {
  // Servidor de Homologação
  homologacao: 'https://h-apigateway.conectagov.np.estaleiro.serpro.gov.br/api-cadunico-servicos-dados',
  // Servidor de Produção
  producao: 'https://apigateway.conectagov.estaleiro.serpro.gov.br/api-cadunico-servicos-dados',
};

// Headers padrão para as requisições (exemplo - deve ser configurado conforme autorização)
const DEFAULT_HEADERS: ApiHeaders = {
  'X-Consumer-Id': 'AGU',
  'X-Consumer-Id-Type': 'Sigla',
  'X-Authorization-Id': '0002452-51.2016.2.00.0001',
  'X-Authorization-Id-Type': 'Processo',
};

// Usar ambiente de homologação por padrão
const BASE_URL = API_CONFIG.homologacao;

/**
 * Consulta dados do CADUNICO por CPF
 */
export async function consultarPorCPF(
  cpf: string,
  customHeaders?: Partial<ApiHeaders>
): Promise<DadosSensiveisSGDDTO> {
  const headers = { ...DEFAULT_HEADERS, ...customHeaders };
  
  const response = await fetch(`${BASE_URL}/v1/dp/dadosFamiliar/${cpf}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erro na consulta: ${response.status} - ${response.statusText}`);
  }

  return response.json();
}

/**
 * Consulta dados do CADUNICO por NIS
 */
export async function consultarPorNIS(
  nis: string,
  customHeaders?: Partial<ApiHeaders>
): Promise<DadosSensiveisSGDDTO> {
  const headers = { ...DEFAULT_HEADERS, ...customHeaders };
  
  const response = await fetch(`${BASE_URL}/v1/dp/dadosFamiliar/nis/${nis}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erro na consulta: ${response.status} - ${response.statusText}`);
  }

  return response.json();
}

/**
 * Consulta dados do CADUNICO por CPF ou NIS
 */
export async function consultarDados(
  valor: string,
  tipo: SearchType,
  customHeaders?: Partial<ApiHeaders>
): Promise<DadosSensiveisSGDDTO> {
  if (tipo === 'cpf') {
    return consultarPorCPF(valor, customHeaders);
  }
  return consultarPorNIS(valor, customHeaders);
}

/**
 * Dados de exemplo para demonstração (quando a API real não está disponível)
 */
export function getDadosExemplo(): DadosSensiveisSGDDTO {
  return {
    dataUltimaAtualizacao: '2024-01-15',
    pessoaCadastrada: true,
    cadastroAtualizado: true,
    faixaRendaFamiliarPerCapita: {
      codigo: 2,
      descricao: 'Até R$ 218,00',
    },
    faixaRendaFamiliarTotal: {
      codigo: 3,
      descricao: 'De R$ 218,01 a R$ 660,00',
    },
    municipio: {
      codigoMunicipioIbge: '3550308',
      nomeMunicipio: 'São Paulo',
      siglaUf: 'SP',
    },
    caracteristicasLocalDomicilio: {
      codigo: 1,
      descricao: 'Área urbana',
    },
    idade: 35,
    familiaBeneficiariaPBF: true,
    sexo: {
      codigo: 2,
      descricao: 'Feminino',
    },
    racaCor: {
      codigo: 3,
      descricao: 'Parda',
    },
    gpte: [
      {
        codigo: 101,
        descricao: 'Família quilombola',
      },
    ],
    quantidadePessoasFamilia: 4,
  };
}

