import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { DadosSensiveisSGDDTO } from '../types/api';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { InfoCard } from './InfoCard';
import { StatusBadge } from './StatusBadge';
import { SectionHeader } from './SectionHeader';

interface ResultadoConsultaProps {
  dados: DadosSensiveisSGDDTO;
}

export function ResultadoConsulta({ dados }: ResultadoConsultaProps) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header com Status */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Resultado da Consulta</Text>
        {dados.dataUltimaAtualizacao && (
          <Text style={styles.headerSubtitle}>
            Última atualização: {dados.dataUltimaAtualizacao}
          </Text>
        )}
        
        <View style={styles.badgesContainer}>
          <StatusBadge
            isActive={dados.pessoaCadastrada ?? false}
            activeText="Cadastrada"
            inactiveText="Não cadastrada"
          />
          <StatusBadge
            isActive={dados.cadastroAtualizado ?? false}
            activeText="Atualizado"
            inactiveText="Desatualizado"
          />
          <StatusBadge
            isActive={dados.familiaBeneficiariaPBF ?? false}
            activeText="Bolsa Família"
            inactiveText="Sem Bolsa Família"
          />
        </View>
      </View>

      {/* Dados Pessoais */}
      <SectionHeader icon="person" title="Dados Pessoais" />
      
      <InfoCard
        icon="calendar"
        title="Idade"
        value={dados.idade ? `${dados.idade} anos` : undefined}
      />
      <InfoCard
        icon="male-female"
        title="Sexo"
        value={dados.sexo?.descricao}
      />
      <InfoCard
        icon="color-palette"
        title="Raça/Cor"
        value={dados.racaCor?.descricao}
      />

      {/* Dados da Família */}
      <SectionHeader icon="people" title="Dados Familiares" />
      
      <InfoCard
        icon="home"
        title="Pessoas na Família"
        value={dados.quantidadePessoasFamilia}
        variant="info"
      />
      
      {dados.faixaRendaFamiliarPerCapita && (
        <InfoCard
          icon="wallet"
          title="Renda Familiar Per Capita"
          value={dados.faixaRendaFamiliarPerCapita.descricao}
          subtitle={`Código: ${dados.faixaRendaFamiliarPerCapita.codigo}`}
          variant="warning"
        />
      )}
      
      {dados.faixaRendaFamiliarTotal && (
        <InfoCard
          icon="cash"
          title="Renda Familiar Total"
          value={dados.faixaRendaFamiliarTotal.descricao}
          subtitle={`Código: ${dados.faixaRendaFamiliarTotal.codigo}`}
          variant="warning"
        />
      )}

      {/* Localização */}
      <SectionHeader icon="location" title="Localização" />
      
      {dados.municipio && (
        <>
          <InfoCard
            icon="business"
            title="Município"
            value={dados.municipio.nomeMunicipio}
            subtitle={dados.municipio.siglaUf}
          />
          <InfoCard
            icon="map"
            title="Código IBGE"
            value={dados.municipio.codigoMunicipioIbge}
          />
        </>
      )}
      
      {dados.caracteristicasLocalDomicilio && (
        <InfoCard
          icon="navigate"
          title="Tipo de Domicílio"
          value={dados.caracteristicasLocalDomicilio.descricao}
          subtitle={`Código: ${dados.caracteristicasLocalDomicilio.codigo}`}
        />
      )}

      {/* Grupos Tradicionais */}
      {dados.gpte && dados.gpte.length > 0 && (
        <>
          <SectionHeader icon="flag" title="Grupos Tradicionais (GPTE)" />
          {dados.gpte.map((grupo, index) => (
            <InfoCard
              key={index}
              icon="ribbon"
              title={`Grupo ${index + 1}`}
              value={grupo.descricao}
              subtitle={`Código: ${grupo.codigo}`}
              variant="success"
            />
          ))}
        </>
      )}

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerCard: {
    backgroundColor: COLORS.backgroundCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  footer: {
    height: SPACING.xxl,
  },
});

