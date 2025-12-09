import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  IconButton,
  Chip,
  Button,
  Dialog,
  Portal,
  Divider,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { DadosSensiveisSGDDTO, SearchType } from '../types/api';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

interface HistoricoItem {
  id: string;
  tipo: SearchType;
  valor: string;
  dados: DadosSensiveisSGDDTO;
  data: string;
}

export default function HistoricoScreen() {
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<HistoricoItem | null>(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);

  const carregarHistorico = async () => {
    try {
      const data = await AsyncStorage.getItem('historico');
      if (data) {
        setHistorico(JSON.parse(data));
      }
    } catch (e) {
      console.error('Erro ao carregar histórico:', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarHistorico();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarHistorico();
    setRefreshing(false);
  };

  const limparHistorico = async () => {
    try {
      await AsyncStorage.removeItem('historico');
      setHistorico([]);
      setConfirmDeleteVisible(false);
    } catch (e) {
      console.error('Erro ao limpar histórico:', e);
    }
  };

  const removerItem = async (id: string) => {
    try {
      const novoHistorico = historico.filter((item) => item.id !== id);
      await AsyncStorage.setItem('historico', JSON.stringify(novoHistorico));
      setHistorico(novoHistorico);
    } catch (e) {
      console.error('Erro ao remover item:', e);
    }
  };

  const formatarData = (dataISO: string) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderItem = ({ item }: { item: HistoricoItem }) => (
    <Card
      style={styles.card}
      onPress={() => {
        setSelectedItem(item);
        setDialogVisible(true);
      }}
    >
      <Card.Content style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View style={styles.cardInfo}>
            <Chip
              mode="flat"
              style={[
                styles.chip,
                { backgroundColor: item.tipo === 'cpf' ? `${COLORS.primary}30` : `${COLORS.accent}30` },
              ]}
              textStyle={{ color: item.tipo === 'cpf' ? COLORS.primary : COLORS.accent }}
            >
              {item.tipo.toUpperCase()}
            </Chip>
            <Text style={styles.cardValue}>{item.valor}</Text>
          </View>
          <IconButton
            icon="delete-outline"
            iconColor={COLORS.error}
            size={20}
            onPress={() => removerItem(item.id)}
          />
        </View>
        
        <Divider style={styles.divider} />
        
        <View style={styles.cardDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="person" size={16} color={COLORS.textMuted} />
            <Text style={styles.detailText}>
              {item.dados.sexo?.descricao || 'N/A'} • {item.dados.idade || 'N/A'} anos
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="location" size={16} color={COLORS.textMuted} />
            <Text style={styles.detailText}>
              {item.dados.municipio?.nomeMunicipio || 'N/A'} - {item.dados.municipio?.siglaUf || 'N/A'}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time" size={16} color={COLORS.textMuted} />
            <Text style={styles.detailText}>{formatarData(item.data)}</Text>
          </View>
        </View>

        <View style={styles.statusContainer}>
          {item.dados.pessoaCadastrada && (
            <Chip
              mode="flat"
              style={[styles.statusChip, { backgroundColor: `${COLORS.success}20` }]}
              textStyle={{ color: COLORS.success, fontSize: 11 }}
              icon={() => <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />}
            >
              Cadastrada
            </Chip>
          )}
          {item.dados.familiaBeneficiariaPBF && (
            <Chip
              mode="flat"
              style={[styles.statusChip, { backgroundColor: `${COLORS.gold}20` }]}
              textStyle={{ color: COLORS.gold, fontSize: 11 }}
              icon={() => <Ionicons name="star" size={14} color={COLORS.gold} />}
            >
              Bolsa Família
            </Chip>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={80} color={COLORS.textMuted} />
      <Text style={styles.emptyTitle}>Nenhuma consulta realizada</Text>
      <Text style={styles.emptyText}>
        As consultas que você realizar aparecerão aqui
      </Text>
    </View>
  );

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="time" size={28} color={COLORS.accent} />
            <Text style={styles.title}>Histórico</Text>
          </View>
          {historico.length > 0 && (
            <Button
              mode="text"
              textColor={COLORS.error}
              onPress={() => setConfirmDeleteVisible(true)}
              icon="delete-sweep"
            >
              Limpar
            </Button>
          )}
        </View>

        <FlatList
          data={historico}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.accent}
              colors={[COLORS.accent]}
            />
          }
        />

        {/* Dialog de Detalhes */}
        <Portal>
          <Dialog
            visible={dialogVisible}
            onDismiss={() => setDialogVisible(false)}
            style={styles.dialog}
          >
            <Dialog.Title style={styles.dialogTitle}>
              Detalhes da Consulta
            </Dialog.Title>
            <Dialog.Content>
              {selectedItem && (
                <View>
                  <Text style={styles.dialogLabel}>Tipo: {selectedItem.tipo.toUpperCase()}</Text>
                  <Text style={styles.dialogLabel}>Valor: {selectedItem.valor}</Text>
                  <Text style={styles.dialogLabel}>Data: {formatarData(selectedItem.data)}</Text>
                  <Divider style={styles.dialogDivider} />
                  <Text style={styles.dialogLabel}>
                    Renda Per Capita: {selectedItem.dados.faixaRendaFamiliarPerCapita?.descricao || 'N/A'}
                  </Text>
                  <Text style={styles.dialogLabel}>
                    Pessoas na Família: {selectedItem.dados.quantidadePessoasFamilia || 'N/A'}
                  </Text>
                </View>
              )}
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setDialogVisible(false)}>Fechar</Button>
            </Dialog.Actions>
          </Dialog>

          {/* Dialog de Confirmação */}
          <Dialog
            visible={confirmDeleteVisible}
            onDismiss={() => setConfirmDeleteVisible(false)}
            style={styles.dialog}
          >
            <Dialog.Title style={styles.dialogTitle}>
              Limpar Histórico
            </Dialog.Title>
            <Dialog.Content>
              <Text style={styles.dialogText}>
                Tem certeza que deseja limpar todo o histórico de consultas?
              </Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setConfirmDeleteVisible(false)}>Cancelar</Button>
              <Button textColor={COLORS.error} onPress={limparHistorico}>
                Limpar
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  listContent: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    flexGrow: 1,
  },
  card: {
    backgroundColor: COLORS.backgroundCard,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  cardContent: {
    padding: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  chip: {
    height: 28,
  },
  cardValue: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  divider: {
    marginVertical: SPACING.sm,
    backgroundColor: COLORS.backgroundLight,
  },
  cardDetails: {
    gap: SPACING.xs,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  detailText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
  },
  statusChip: {
    height: 26,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
  },
  emptyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  dialog: {
    backgroundColor: COLORS.backgroundCard,
  },
  dialogTitle: {
    color: COLORS.textPrimary,
  },
  dialogLabel: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  dialogText: {
    color: COLORS.textSecondary,
  },
  dialogDivider: {
    marginVertical: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
  },
});

