import { useState } from 'react';
import { Alert, SectionList, View } from 'react-native';

import { ArticleItem } from '@/features/shopping/components/ArticleItem';
import { ProgressHeader } from '@/features/shopping/components/ProgressHeader';
import { RayonHeader } from '@/features/shopping/components/RayonHeader';
import { MOCK_ARTICLES } from '@/features/shopping/constants';
import { groupByRayon } from '@/features/shopping/utils/groupByRayon';
import { FloatingButton } from '@/shared/components/FloatingButton';
import { colors } from '@/theme';

export default function Index() {
  const [articles, setArticles] = useState(MOCK_ARTICLES);

  const toggle = (id: string) => {
    setArticles((current) =>
      current.map((a) => (a.id === id ? { ...a, coche: !a.coche } : a)),
    );
  };

  const done = articles.filter((a) => a.coche).length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SectionList
        sections={groupByRayon(articles)}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListHeaderComponent={
          <ProgressHeader total={articles.length} done={done} />
        }
        renderSectionHeader={({ section }) => (
          <RayonHeader rayon={section.rayon} count={section.data.length} />
        )}
        renderItem={({ item, index, section }) => (
          <ArticleItem
            article={item}
            isFirst={index === 0}
            isLast={index === section.data.length - 1}
            onToggle={toggle}
          />
        )}
      />

      <FloatingButton
        label="Ajouter"
        onPress={() => Alert.alert('Bientôt', 'Le formulaire arrive au jour 2')}
      />
    </View>
  );
}