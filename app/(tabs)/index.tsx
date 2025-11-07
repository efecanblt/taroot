import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/stores/authStore';
import { useCreditsStore } from '@/stores/creditsStore';
import { useCardOfTheDay } from '@/services/queries/useContent';
import { useCreditBalance } from '@/services/queries/useCredits';
import { theme } from '@/utils/theme';
import { READING_COSTS } from '@/utils/constants';

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);
  const balance = useCreditsStore((state) => state.balance);

  // Fetch card of the day
  const { data: cardData, isLoading: isLoadingCard } = useCardOfTheDay();

  // Fetch credit balance (will update Zustand store)
  useCreditBalance();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>
              {user?.fullName || user?.email?.split('@')[0] || 'Seeker'}
            </Text>
          </View>

          {/* Credit Balance */}
          <View style={styles.creditBadge}>
            <Ionicons name="diamond" size={16} color={theme.colors.secondary} />
            <Text style={styles.creditText}>{balance}</Text>
          </View>
        </View>

        {/* Card of the Day */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Card of the Day</Text>

          {isLoadingCard ? (
            <View style={styles.cardPlaceholder}>
              <Text style={styles.placeholderText}>Loading...</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.card} activeOpacity={0.9}>
              <LinearGradient
                colors={['#9B59B6', '#7D3C98']}
                style={styles.cardGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                {/* Placeholder for card image */}
                <View style={styles.cardImagePlaceholder}>
                  <Ionicons name="sparkles" size={48} color="#fff" />
                  <Text style={styles.cardName}>
                    {cardData?.card.name || 'The Fool'}
                  </Text>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardMessage}>
                    {cardData?.card.message ||
                      'Embrace new opportunities with an open heart. Today is perfect for taking a leap of faith.'}
                  </Text>

                  <View style={styles.cardFooter}>
                    <Text style={styles.cardDate}>
                      {new Date().toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Text>
                    <View style={styles.freeTag}>
                      <Text style={styles.freeTagText}>FREE</Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        {/* AI Readings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Premium AI Readings</Text>
          <Text style={styles.sectionSubtitle}>
            Get personalized insights powered by advanced AI
          </Text>

          {/* AI Tarot Reading */}
          <TouchableOpacity style={styles.readingCard} activeOpacity={0.8}>
            <View style={styles.readingIcon}>
              <LinearGradient
                colors={['#9B59B6', '#7D3C98']}
                style={styles.iconGradient}
              >
                <Ionicons name="star" size={24} color="#fff" />
              </LinearGradient>
            </View>

            <View style={styles.readingContent}>
              <Text style={styles.readingTitle}>AI Tarot Reading</Text>
              <Text style={styles.readingDescription}>
                Ask a question and receive a personalized tarot interpretation
              </Text>
              <View style={styles.readingFooter}>
                <View style={styles.costBadge}>
                  <Ionicons
                    name="diamond"
                    size={12}
                    color={theme.colors.secondary}
                  />
                  <Text style={styles.costText}>
                    {READING_COSTS.tarot.single}-{READING_COSTS.tarot.celticCross}{' '}
                    credits
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.colors.textSecondary}
                />
              </View>
            </View>
          </TouchableOpacity>

          {/* AI Dream Interpreter */}
          <TouchableOpacity style={styles.readingCard} activeOpacity={0.8}>
            <View style={styles.readingIcon}>
              <LinearGradient
                colors={['#3498DB', '#2980B9']}
                style={styles.iconGradient}
              >
                <Ionicons name="moon" size={24} color="#fff" />
              </LinearGradient>
            </View>

            <View style={styles.readingContent}>
              <Text style={styles.readingTitle}>AI Dream Interpreter</Text>
              <Text style={styles.readingDescription}>
                Uncover the hidden meanings in your dreams
              </Text>
              <View style={styles.readingFooter}>
                <View style={styles.costBadge}>
                  <Ionicons
                    name="diamond"
                    size={12}
                    color={theme.colors.secondary}
                  />
                  <Text style={styles.costText}>
                    {READING_COSTS.dream.basic}-{READING_COSTS.dream.detailed}{' '}
                    credits
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.colors.textSecondary}
                />
              </View>
            </View>
          </TouchableOpacity>

          {/* AI Astrology (Coming Soon) */}
          <View style={[styles.readingCard, styles.readingCardDisabled]}>
            <View style={styles.readingIcon}>
              <LinearGradient
                colors={['#F39C12', '#D68910']}
                style={styles.iconGradient}
              >
                <Ionicons name="planet" size={24} color="#fff" />
              </LinearGradient>
            </View>

            <View style={styles.readingContent}>
              <Text style={styles.readingTitle}>AI Astrology Reading</Text>
              <Text style={styles.readingDescription}>
                Discover insights from your birth chart
              </Text>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>COMING SOON</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Ionicons name="calendar" size={20} color={theme.colors.primary} />
            <Text style={styles.statValue}>-</Text>
            <Text style={styles.statLabel}>Days Active</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="book" size={20} color={theme.colors.accent} />
            <Text style={styles.statValue}>-</Text>
            <Text style={styles.statLabel}>Total Readings</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="heart" size={20} color={theme.colors.error} />
            <Text style={styles.statValue}>-</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.xl,
  },
  greeting: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  userName: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  creditBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    gap: 6,
  },
  creditText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },

  // Section
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  sectionSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },

  // Card of the Day
  card: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  cardGradient: {
    padding: theme.spacing.lg,
  },
  cardImagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xl,
  },
  cardName: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: '#fff',
    marginTop: theme.spacing.md,
  },
  cardContent: {
    marginTop: theme.spacing.md,
  },
  cardMessage: {
    fontSize: theme.fontSize.md,
    color: '#fff',
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardDate: {
    fontSize: theme.fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  freeTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  freeTagText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.bold,
    color: '#fff',
  },
  cardPlaceholder: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xxl,
    alignItems: 'center',
  },
  placeholderText: {
    color: theme.colors.textSecondary,
  },

  // Reading Cards
  readingCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  readingCardDisabled: {
    opacity: 0.6,
  },
  readingIcon: {
    marginRight: theme.spacing.md,
  },
  iconGradient: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  readingContent: {
    flex: 1,
  },
  readingTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: 4,
  },
  readingDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    lineHeight: 20,
  },
  readingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  costText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  comingSoonBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.backgroundTertiary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  comingSoonText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.semibold,
  },

  // Stats
  statsSection: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  statValue: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginVertical: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
