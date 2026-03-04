// src/screens/CommunityScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Spacing, BorderRadius} from '../utils/theme';

const POSTS = [
  {
    id: '1',
    author: 'Mia R.',
    time: '10 min ago',
    text: 'The underpass on Elm St is really poorly lit at night. I now take the longer route but feel much safer. Anyone else avoid it?',
    likes: 12,
    replies: 3,
    tag: 'Area Warning',
    tagColor: Colors.danger,
  },
  {
    id: '2',
    author: 'Jordan T.',
    time: '1 hr ago',
    text: 'The SafeCall feature saved me today on the subway. Some guy kept staring and I activated it — he immediately moved away. Thank you 🙏',
    likes: 34,
    replies: 8,
    tag: 'Experience',
    tagColor: Colors.success,
  },
  {
    id: '3',
    author: 'Priya S.',
    time: '2 hrs ago',
    text: 'Tip: If you feel followed, walk into any busy shop and let staff know. Most stores have a policy to help. Stay safe everyone 💜',
    likes: 58,
    replies: 11,
    tag: 'Safety Tip',
    tagColor: Colors.primary,
  },
];

const ARTICLES = [
  {title: 'How to Stay Safe on Public Transit', emoji: '🚇', readTime: '3 min'},
  {title: '5 Ways to Walk Confidently at Night', emoji: '🌙', readTime: '4 min'},
  {title: 'What to Do If You Feel Followed', emoji: '🏃‍♀️', readTime: '2 min'},
  {title: 'Building a Personal Safety Network', emoji: '🤝', readTime: '5 min'},
];

export default function CommunityScreen() {
  const [activeTab, setActiveTab] = useState<'forum' | 'resources'>('forum');
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    if (!newPost.trim()) return;
    Alert.alert('Posted!', 'Your message has been shared with the community.');
    setNewPost('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.tabBar}>
        {(['forum', 'resources'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}>
              {tab === 'forum' ? '💬 Forum' : '📚 Resources'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {activeTab === 'forum' ? (
          <>
            {/* Post composer */}
            <View style={styles.composer}>
              <TextInput
                style={styles.composerInput}
                placeholder="Share a tip, experience, or ask for advice..."
                placeholderTextColor={Colors.textMuted}
                value={newPost}
                onChangeText={setNewPost}
                multiline
              />
              <TouchableOpacity style={styles.postBtn} onPress={handlePost}>
                <Text style={styles.postBtnText}>Post</Text>
              </TouchableOpacity>
            </View>

            {/* Posts */}
            {POSTS.map(post => (
              <View key={post.id} style={styles.postCard}>
                <View style={styles.postHeader}>
                  <View style={styles.postAuthorRow}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarLetter}>
                        {post.author.charAt(0)}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.postAuthor}>{post.author}</Text>
                      <Text style={styles.postTime}>{post.time}</Text>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.postTag,
                      {backgroundColor: post.tagColor + '22'},
                    ]}>
                    <Text style={[styles.postTagText, {color: post.tagColor}]}>
                      {post.tag}
                    </Text>
                  </View>
                </View>
                <Text style={styles.postText}>{post.text}</Text>
                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>❤️ {post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>💬 {post.replies}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>↗️ Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            <Text style={styles.resourcesTitle}>Safety Resources</Text>
            <Text style={styles.resourcesSub}>
              Curated guides and educational content
            </Text>
            {ARTICLES.map(a => (
              <TouchableOpacity key={a.title} style={styles.articleCard}>
                <Text style={styles.articleEmoji}>{a.emoji}</Text>
                <View style={styles.articleContent}>
                  <Text style={styles.articleTitle}>{a.title}</Text>
                  <Text style={styles.articleMeta}>📖 {a.readTime} read</Text>
                </View>
                <Text style={styles.articleArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    margin: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
  },
  tabActive: {backgroundColor: Colors.primary},
  tabText: {fontSize: 14, color: Colors.textMuted, fontWeight: '500'},
  tabTextActive: {color: Colors.white, fontWeight: '700'},
  scroll: {paddingHorizontal: Spacing.md, paddingBottom: 30},
  composer: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 12,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  composerInput: {
    color: Colors.text,
    fontSize: 14,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  postBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'flex-end',
  },
  postBtnText: {color: Colors.white, fontWeight: '600', fontSize: 13},
  postCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postAuthorRow: {flexDirection: 'row', alignItems: 'center', gap: 8},
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {color: Colors.white, fontWeight: '700', fontSize: 14},
  postAuthor: {fontSize: 13, fontWeight: '600', color: Colors.text},
  postTime: {fontSize: 11, color: Colors.textMuted},
  postTag: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  postTagText: {fontSize: 10, fontWeight: '600'},
  postText: {fontSize: 14, color: Colors.textLight, lineHeight: 20},
  postActions: {flexDirection: 'row', gap: 16},
  actionBtn: {paddingVertical: 4},
  actionText: {fontSize: 13, color: Colors.textMuted},
  resourcesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  resourcesSub: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  articleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  articleEmoji: {fontSize: 28},
  articleContent: {flex: 1},
  articleTitle: {fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 3},
  articleMeta: {fontSize: 12, color: Colors.textMuted},
  articleArrow: {fontSize: 22, color: Colors.textMuted},
});
