import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  TextInput, 
  Button, 
  SegmentedButtons, 
  Card,
  ActivityIndicator,
  Snackbar,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DadosSensiveisSGDDTO, SearchType } from '../types/api';
import { consultarDados, getDadosExemplo } from '../services/api';
import { ResultadoConsulta } from '../components/ResultadoConsulta';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

export default function ConsultaScreen() {
  const [searchValue, setSearchValue] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('cpf');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<DadosSensiveisSGDDTO | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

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

  const handleTypeChange = (type: string) => {
    setSearchType(type as SearchType);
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

  const salvarHistorico = async (dados: DadosSensiveisSGDDTO, tipo: SearchType, valor: string) => {
    try {
      const historico = await AsyncStorage.getItem('historico');
      const historicoArray = historico ? JSON.parse(historico) : [];
      
      const novoItem = {
        id: Date.now().toString(),
        tipo,
        valor,
        dados,
        data: new Date().toISOString(),
      };
      
      historicoArray.unshift(novoItem);
      // Manter apenas os últimos 20 registros
      const historicoLimitado = historicoArray.slice(0, 20);
      
      await AsyncStorage.setItem('historico', JSON.stringify(historicoLimitado));
    } catch (e) {
      console.error('Erro ao salvar histórico:', e);
    }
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
      await salvarHistorico(dados, searchType, searchValue);
      setSnackbarMessage('Consulta realizada com sucesso!');
      setSnackbarVisible(true);
    } catch (err) {
      // Se a API falhar, mostrar dados de exemplo para demonstração
      Alert.alert(
        'Modo Demonstração',
        'A API do CADUNICO requer autenticação. Exibindo dados de exemplo para demonstração.',
        [
          {
            text: 'OK',
            onPress: async () => {
              const dadosExemplo = getDadosExemplo();
              setResultado(dadosExemplo);
              await salvarHistorico(dadosExemplo, searchType, searchValue);
            },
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
                Consulte informações do Cadastro Único
              </Text>
            </View>

            {/* Card de Busca */}
            <Card style={styles.searchCard}>
              <Card.Content>
                {/* Seletor de Tipo */}
                <SegmentedButtons
                  value={searchType}
                  onValueChange={handleTypeChange}
                  buttons={[
                    {
                      value: 'cpf',
                      label: 'CPF',
                      icon: 'card-account-details',
                    },
                    {
                      value: 'nis',
                      label: 'NIS',
                      icon: 'file-document',
                    },
                  ]}
                  style={styles.segmentedButtons}
                />

                {/* Campo de Busca */}
                <TextInput
                  mode="outlined"
                  label={searchType === 'cpf' ? 'Digite o CPF' : 'Digite o NIS'}
                  placeholder={searchType === 'cpf' ? '000.000.000-00' : '11 dígitos'}
                  value={searchValue}
                  onChangeText={handleInputChange}
                  keyboardType="numeric"
                  maxLength={searchType === 'cpf' ? 14 : 11}
                  error={!!error}
                  left={<TextInput.Icon icon="magnify" />}
                  right={
                    searchValue.length > 0 ? (
                      <TextInput.Icon icon="close" onPress={handleClear} />
                    ) : null
                  }
                  style={styles.input}
                  outlineColor={COLORS.backgroundLight}
                  activeOutlineColor={COLORS.accent}
                  textColor={COLORS.textPrimary}
                />

                {error && (
                  <Text style={styles.errorText}>{error}</Text>
                )}

                {/* Botão de Busca */}
                <Button
                  mode="contained"
                  onPress={handleSearch}
                  disabled={!searchValue || loading}
                  loading={loading}
                  icon="magnify"
                  style={styles.searchButton}
                  contentStyle={styles.searchButtonContent}
                  labelStyle={styles.searchButtonLabel}
                >
                  {loading ? 'Consultando...' : 'Consultar'}
                </Button>
              </Card.Content>
            </Card>

            {/* Resultado */}
            {resultado && (
              <View style={styles.resultContainer}>
                <ResultadoConsulta dados={resultado} />
              </View>
            )}

            {/* Info quando não há resultado */}
            {!resultado && !loading && (
              <Card style={styles.infoCard}>
                <Card.Content>
                  <View style={styles.infoHeader}>
                    <Ionicons name="information-circle" size={24} color={COLORS.info} />
                    <Text style={styles.infoTitle}>Informações Disponíveis</Text>
                  </View>
                  
                  <View style={styles.featureList}>
                    {[
                      'Situação cadastral',
                      'Faixa de renda familiar',
                      'Dados demográficos',
                      'Localização (município/UF)',
                      'Benefício Bolsa Família',
                    ].map((item, index) => (
                      <View key={index} style={styles.featureItem}>
                        <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                        <Text style={styles.featureText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                </Card.Content>
              </Card>
            )}
          </ScrollView>
        </KeyboardAvoidingView>

        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={3000}
          style={styles.snackbar}
        >
          {snackbarMessage}
        </Snackbar>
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
    marginTop: SPACING.md,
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
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  searchCard: {
    backgroundColor: COLORS.backgroundCard,
    marginBottom: SPACING.lg,
  },
  segmentedButtons: {
    marginBottom: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.backgroundLight,
    marginBottom: SPACING.sm,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  searchButton: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.accent,
  },
  searchButtonContent: {
    height: 50,
  },
  searchButtonLabel: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  resultContainer: {
    marginTop: SPACING.md,
  },
  infoCard: {
    backgroundColor: COLORS.backgroundCard,
    marginTop: SPACING.md,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  infoTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  featureList: {
    gap: SPACING.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  snackbar: {
    backgroundColor: COLORS.success,
  },
});
