import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { DadosSensiveisSGDDTO, SearchType } from '../types/api';
import { consultarDados, getDadosExemplo } from '../services/api';
import { ResultadoConsulta } from '../components/ResultadoConsulta';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function HomeScreen() {
  const [searchValue, setSearchValue] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('cpf');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<DadosSensiveisSGDDTO | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9)
      return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
  };

  const formatNIS = (value: string) => {
    return value.replace(/\D/g, '').slice(0, 11);
  };

  const handleInputChange = (value: string) => {
    if (searchType === 'cpf') {
      setSearchValue(formatCPF(value));
    } else {
      setSearchValue(formatNIS(value));
    }
    setError(null);
  };

  const handleTypeChange = (type: SearchType) => {
    setSearchType(type);
    setSearchValue('');
    setError(null);
  };

  const validateInput = () => {
    const numbers = searchValue.replace(/\D/g, '');
    if (searchType === 'cpf' && numbers.length !== 11) {
      setError('CPF deve conter 11 dígitos');
      return false;
    }
    if (searchType === 'nis' && numbers.length !== 11) {
      setError('NIS deve conter 11 dígitos');
      return false;
    }
    return true;
  };

  const handleSearch = useCallback(async () => {
    if (!validateInput()) return;

    setLoading(true);
    setError(null);
    setResultado(null);

    try {
      const cleanValue = searchValue.replace(/\D/g, '');
      const dados = await consultarDados(cleanValue, searchType);
      setResultado(dados);
    } catch (err) {
      // Se a API falhar, mostrar dados de exemplo para demonstração
      Alert.alert(
        'Modo Demonstração',
        'A API do CADUNICO requer autenticação. Exibindo dados de exemplo para demonstração.',
        [
          {
            text: 'OK',
            onPress: () => setResultado(getDadosExemplo()),
          },
        ]
      );
    } finally {
      setLoading(false);
    }
  }, [searchValue, searchType]);

  const handleClear = () => {
    setSearchValue('');
    setResultado(null);
    setError(null);
  };

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Ionicons name="shield-checkmark" size={48} color={COLORS.accent} />
              </View>
              <Text style={styles.title}>Consulta CADUNICO</Text>
              <Text style={styles.subtitle}>
                Consulte informações do Cadastro Único para Programas Sociais
              </Text>
            </View>

            {/* Seletor de Tipo */}
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  searchType === 'cpf' && styles.typeButtonActive,
                ]}
                onPress={() => handleTypeChange('cpf')}
              >
                <Ionicons
                  name="card"
                  size={20}
                  color={searchType === 'cpf' ? COLORS.background : COLORS.textSecondary}
                />
                <Text
                  style={[
                    styles.typeButtonText,
                    searchType === 'cpf' && styles.typeButtonTextActive,
                  ]}
                >
                  CPF
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeButton,
                  searchType === 'nis' && styles.typeButtonActive,
                ]}
                onPress={() => handleTypeChange('nis')}
              >
                <Ionicons
                  name="document-text"
                  size={20}
                  color={searchType === 'nis' ? COLORS.background : COLORS.textSecondary}
                />
                <Text
                  style={[
                    styles.typeButtonText,
                    searchType === 'nis' && styles.typeButtonTextActive,
                  ]}
                >
                  NIS
                </Text>
              </TouchableOpacity>
            </View>

            {/* Campo de Busca */}
            <View style={styles.searchContainer}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="search"
                  size={22}
                  color={COLORS.textSecondary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={
                    searchType === 'cpf'
                      ? 'Digite o CPF (000.000.000-00)'
                      : 'Digite o NIS (11 dígitos)'
                  }
                  placeholderTextColor={COLORS.textMuted}
                  value={searchValue}
                  onChangeText={handleInputChange}
                  keyboardType="numeric"
                  maxLength={searchType === 'cpf' ? 14 : 11}
                />
                {searchValue.length > 0 && (
                  <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
                    <Ionicons name="close-circle" size={22} color={COLORS.textMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {error && (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={16} color={COLORS.error} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}

              <TouchableOpacity
                style={[
                  styles.searchButton,
                  (!searchValue || loading) && styles.searchButtonDisabled,
                ]}
                onPress={handleSearch}
                disabled={!searchValue || loading}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={COLORS.background} />
                ) : (
                  <>
                    <Ionicons name="search" size={20} color={COLORS.background} />
                    <Text style={styles.searchButtonText}>Consultar</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* Resultado */}
            {resultado && (
              <View style={styles.resultContainer}>
                <ResultadoConsulta dados={resultado} />
              </View>
            )}

            {/* Info */}
            {!resultado && (
              <View style={styles.infoContainer}>
                <View style={styles.infoCard}>
                  <Ionicons name="information-circle" size={24} color={COLORS.info} />
                  <Text style={styles.infoText}>
                    Esta aplicação consulta a API do CADUNICO (Cadastro Único) da Dataprev
                    para obter informações sobre beneficiários de programas sociais.
                  </Text>
                </View>

                <View style={styles.featuresContainer}>
                  <Text style={styles.featuresTitle}>Informações disponíveis:</Text>
                  <View style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                    <Text style={styles.featureText}>Situação cadastral</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                    <Text style={styles.featureText}>Faixa de renda familiar</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                    <Text style={styles.featureText}>Dados demográficos</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                    <Text style={styles.featureText}>Localização (município/UF)</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                    <Text style={styles.featureText}>Benefício Bolsa Família</Text>
                  </View>
                </View>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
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
    marginTop: SPACING.lg,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: `${COLORS.accent}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: SPACING.lg,
  },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.sm,
  },
  typeButtonActive: {
    backgroundColor: COLORS.accent,
  },
  typeButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  typeButtonTextActive: {
    color: COLORS.background,
  },
  searchContainer: {
    marginBottom: SPACING.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: FONT_SIZES.lg,
    color: COLORS.textPrimary,
  },
  clearButton: {
    padding: SPACING.xs,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    marginLeft: SPACING.xs,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
    ...SHADOWS.md,
  },
  searchButtonDisabled: {
    backgroundColor: COLORS.backgroundCard,
  },
  searchButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.background,
  },
  resultContainer: {
    marginTop: SPACING.md,
  },
  infoContainer: {
    marginTop: SPACING.lg,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${COLORS.info}15`,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.info,
  },
  infoText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    lineHeight: 20,
  },
  featuresContainer: {
    backgroundColor: COLORS.backgroundCard,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  featuresTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
});

