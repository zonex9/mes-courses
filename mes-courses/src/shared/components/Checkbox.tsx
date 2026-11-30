
/**
 * case à cocher à gauche de chaque article de la liste
 * tu pourras l'utiliser dans d'autres composants si tu veux, 
 * exemple pour créer un composant ArticleItem qui contient le nom de l'article, la quantité et la case à cocher
 */
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/theme';

type Props = {
  checked: boolean;
  onPress: () => void;
};

export function Checkbox({ checked, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={[styles.box, checked && styles.boxChecked]}
    >
      {checked && <Ionicons name="checkmark" size={16} color={colors.white} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#C9CFCB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: colors.checked,
    borderColor: colors.checked,
  },
});