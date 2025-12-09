import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  Button,
  List,
  Avatar,
  Divider,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

export default function SobreScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="shield-checkmark" size={64} color={COLORS.accent} />
            </View>
            <Text style={styles.title}>Consulta CADUNICO</Text>
            <Text style={styles.version}>Versão 1.0.0</Text>
          </View>

          {/* Sobre o App */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Ionicons name="information-circle" size={24} color={COLORS.accent} />
                <Text style={styles.sectionTitle}>Sobre o Aplicativo</Text>
              </View>
              <Text style={styles.description}>
                Este aplicativo permite consultar informações do CADUNICO (Cadastro Único 
                para Programas Sociais do Governo Federal) através da API oficial da Dataprev.
              </Text>
              <Text style={styles.description}>
                O Cadastro Único é um instrumento que identifica e caracteriza as famílias 
                de baixa renda, permitindo que o governo conheça melhor a realidade 
                socioeconômica dessa população.
              </Text>
            </Card.Content>
          </Card>

          {/* Funcionalidades */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Ionicons name="apps" size={24} color={COLORS.accent} />
                <Text style={styles.sectionTitle}>Funcionalidades</Text>
              </View>
              
              <List.Item
                title="Consulta por CPF ou NIS"
                description="Busque informações usando o documento do cidadão"
                left={() => (
                  <Avatar.Icon
                    size={40}
                    icon="card-search"
                    style={styles.listIcon}
                    color={COLORS.accent}
                  />
                )}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDescription}
              />
              
              <List.Item
                title="Histórico de Consultas"
                description="Acesse consultas realizadas anteriormente"
                left={() => (
                  <Avatar.Icon
                    size={40}
                    icon="history"
                    style={styles.listIcon}
                    color={COLORS.accent}
                  />
                )}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDescription}
              />
              
              <List.Item
                title="Dados Detalhados"
                description="Visualize informações completas do cadastro"
                left={() => (
                  <Avatar.Icon
                    size={40}
                    icon="file-document"
                    style={styles.listIcon}
                    color={COLORS.accent}
                  />
                )}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDescription}
              />
            </Card.Content>
          </Card>

          {/* Informações da API */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Ionicons name="server" size={24} color={COLORS.accent} />
                <Text style={styles.sectionTitle}>API Utilizada</Text>
              </View>
              
              <View style={styles.apiInfo}>
                <Text style={styles.apiName}>CADUNICOServicosDados</Text>
                <Text style={styles.apiDescription}>
                  Conjunto de Serviços para consulta de informações provenientes 
                  da base do CADUNICO mantida na Dataprev.
                </Text>
              </View>

              <Divider style={styles.divider} />

              <Text style={styles.endpointsTitle}>Endpoints Disponíveis:</Text>
              
              <View style={styles.endpoint}>
                <Ionicons name="arrow-forward" size={16} color={COLORS.success} />
                <Text style={styles.endpointText}>
                  GET /v1/dp/dadosFamiliar/{'{cpf}'}
                </Text>
              </View>
              
              <View style={styles.endpoint}>
                <Ionicons name="arrow-forward" size={16} color={COLORS.success} />
                <Text style={styles.endpointText}>
                  GET /v1/dp/dadosFamiliar/nis/{'{nis}'}
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Tecnologias */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Ionicons name="code-slash" size={24} color={COLORS.accent} />
                <Text style={styles.sectionTitle}>Tecnologias</Text>
              </View>
              
              <View style={styles.techContainer}>
                {[
                  { name: 'React Native', icon: 'logo-react' },
                  { name: 'Expo SDK 54', icon: 'phone-portrait' },
                  { name: 'TypeScript', icon: 'code' },
                  { name: 'React Native Paper', icon: 'layers' },
                ].map((tech, index) => (
                  <View key={index} style={styles.techItem}>
                    <Ionicons name={tech.icon as any} size={20} color={COLORS.accent} />
                    <Text style={styles.techText}>{tech.name}</Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>

          {/* Links */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Ionicons name="link" size={24} color={COLORS.accent} />
                <Text style={styles.sectionTitle}>Links Úteis</Text>
              </View>
              
              <Button
                mode="outlined"
                icon="github"
                onPress={() => openLink('https://github.com/Saulo24/ApiReactNative')}
                style={styles.linkButton}
                textColor={COLORS.textPrimary}
              >
                Repositório no GitHub
              </Button>
              
              <Button
                mode="outlined"
                icon="web"
                onPress={() => openLink('https://www.gov.br/cidadania/pt-br/acoes-e-programas/cadastro-unico')}
                style={styles.linkButton}
                textColor={COLORS.textPrimary}
              >
                Portal do Cadastro Único
              </Button>
            </Card.Content>
          </Card>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Desenvolvido com ❤️ para fins educacionais
            </Text>
            <Text style={styles.footerCopy}>
              © 2024 - Todos os direitos reservados
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    marginTop: SPACING.md,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: `${COLORS.accent}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  version: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  card: {
    backgroundColor: COLORS.backgroundCard,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  listIcon: {
    backgroundColor: `${COLORS.accent}20`,
  },
  listTitle: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  listDescription: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  apiInfo: {
    marginBottom: SPACING.md,
  },
  apiName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.accent,
    marginBottom: SPACING.xs,
  },
  apiDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  divider: {
    marginVertical: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
  },
  endpointsTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  endpoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
    gap: SPACING.sm,
  },
  endpointText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  techItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.accent}15`,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.xs,
  },
  techText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  linkButton: {
    marginBottom: SPACING.sm,
    borderColor: COLORS.backgroundLight,
  },
  footer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  footerCopy: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
});

