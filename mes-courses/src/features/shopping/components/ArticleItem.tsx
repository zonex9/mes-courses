import { StyleSheet, Text, View } from 'react-native';

import { Checkbox } from '@/shared/components/Checkbox';
import { colors, spacing } from '@/theme';
import type { Article } from '../types';

type Props = {
  article: Article;
  isFirst: boolean;
  isLast: boolean;
  onToggle: (id: string) => void;
};

export function ArticleItem({ article, isFirst, isLast, onToggle }: Props) {
  return (
    <View
      style={[
        styles.row,
        isFirst && styles.first,
        isLast && styles.last,
        !isLast && styles.separator,
        article.coche && styles.rowChecked,
      ]}
    >
      <Checkbox checked={article.coche} onPress={() => onToggle(article.id)} />

      <View style={styles.texts}>
        <Text style={[styles.nom, article.coche && styles.nomChecked]}>
          {article.nom}
        </Text>
        <Text style={styles.quantite}>
          {article.quantite} {article.unite}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
  },
  first: {
    borderTopLeftRadius: spacing.radius,
    borderTopRightRadius: spacing.radius,
  },
  last: {
    borderBottomLeftRadius: spacing.radius,
    borderBottomRightRadius: spacing.radius,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowChecked: {
    backgroundColor: '#F3F2EC',
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  nom: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  nomChecked: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  quantite: {
    fontSize: 12,
    color: colors.textMuted,
  },
});