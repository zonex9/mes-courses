/**
 * ce fichier affiche le bandeau vert tout en haut de ta page : celui qui te dit où tu en es dans tes courses.
 * 
 */
import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { formatLongDate } from '@/shared/utils/formatDate';
import { colors, spacing } from '@/theme';

type Props = {
  total: number;
  done: number;
};

export function ProgressHeader({ total, done }: Props) {
  const insets = useSafeAreaInsets();

  const remaining = total - done;
  const progress = total === 0 ? 0 : done / total;

  const message =
    total === 0
      ? 'Ta liste est vide'
      : remaining === 0
        ? 'Tout est dans le caddie !'
        : `Plus que ${remaining} article${remaining > 1 ? 's' : ''} à trouver`;

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.topRow}>
        <View style={styles.logo}>
          <Ionicons name="basket-outline" size={20} color={colors.primary} />
        </View>
        <Text style={styles.appName}>Mon Panier</Text>
      </View>

      <Text style={styles.date}>{formatLongDate()}</Text>

      <View style={styles.titleRow}>
        <Text style={styles.title}>Ma liste</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {done} / {total}
          </Text>
        </View>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>

      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    marginBottom: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.white,
    fontSize: 38,
    fontWeight: '700',
    fontFamily: Platform.select({ ios: 'Georgia', default: 'serif' }),
  },
  counter: {
    backgroundColor: colors.accent,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  counterText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  message: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
  },
});