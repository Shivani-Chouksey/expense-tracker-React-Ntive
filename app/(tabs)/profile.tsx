
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfileScreen() {
  const onEdit = () => {
    // navigate to edit profile
    // e.g., router.push('/profile/edit')
  };

  const onLogout = () => {
    // handle logout
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Cover header */}
        <View style={styles.cover}>
          <View style={styles.coverTopRow}>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="chevron-left" size={22} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="more-horizontal" size={22} color="#0F172A" />
            </TouchableOpacity>
          </View>

          <View style={styles.avatarRow}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/200?img=12' }}
              style={styles.avatar}
            />
            <View style={{ marginLeft: 14 }}>
              <Text style={styles.name}>Enjelin Morgeana</Text>
              <Text style={styles.username}>@enjelin</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editBtn} onPress={onEdit} activeOpacity={0.9}>
            <Feather name="edit-2" size={16} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        {/* <View style={styles.statsRow}>
          <Stat label="Posts" value="128" />
          <View style={styles.dividerV} />
          <Stat label="Followers" value="3.4k" />
          <View style={styles.dividerV} />
          <Stat label="Following" value="284" />
        </View> */}

        {/* About */}
        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bio}>
            Product designer & front-end curious. Coffee, teal palettes, and clean interfaces.
          </Text>

          <View style={styles.tagsRow}>
            <Tag text="UX" />
            <Tag text="React Native" />
            <Tag text="Finance" />
          </View>
        </View> */}

        {/* Quick actions */}
        {/* <View style={styles.actionsRow}>
          <ActionCard
            icon={<Feather name="credit-card" size={20} color="#1C8B72" />}
            title="Wallet"
            subtitle="Manage cards"
          />
          <ActionCard
            icon={<Feather name="bookmark" size={20} color="#1C8B72" />}
            title="Saved"
            subtitle="12 items"
          />
          <ActionCard
            icon={<Feather name="bell" size={20} color="#1C8B72" />}
            title="Alerts"
            subtitle="2 unread"
          />
        </View> */}

        {/* Settings list */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <SettingItem
            icon={<Feather name="user" size={18} color="#0F172A" />}
            title="Account"
            subtitle="Personal info"
          />
          <SettingItem
            icon={<Feather name="lock" size={18} color="#0F172A" />}
            title="Security"
            subtitle="Password, 2FA"
          />
          <SettingItem
            icon={<Feather name="sun" size={18} color="#0F172A" />}
            title="Appearance"
            subtitle="Theme & display"
            trailing={<MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />}
          />
          <SettingItem
            icon={<Feather name="help-circle" size={18} color="#0F172A" />}
            title="Help"
            subtitle="FAQs & support"
          />

          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
            <Feather name="log-out" size={18} color="#DC2626" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom nav (optional) */}
      {/* <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="home" size={22} color="#9AA3AF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="bar-chart-2" size={22} color="#9AA3AF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.centerFab}>
          <Feather name="plus" size={26} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="credit-card" size={22} color="#9AA3AF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={22} color="#1C8B72" />
        </TouchableOpacity>
      </View> */}
    </SafeAreaView>
  );
}

/** Reusable pieces */

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{text}</Text>
    </View>
  );
}

function ActionCard({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <TouchableOpacity style={styles.actionCard} activeOpacity={0.85}>
      <View style={styles.actionIconWrap}>{icon}</View>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

function SettingItem({
  icon,
  title,
  subtitle,
  trailing,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <TouchableOpacity style={styles.settingItem} activeOpacity={0.9}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>{icon}</View>
        <View>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle ? <Text style={styles.settingSubtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {trailing ?? (
        <MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />
      )}
    </TouchableOpacity>
  );
}

const PRIMARY = '#1C8B72';

const styles = StyleSheet.create({
  safe: {
    // flex: 1,
    backgroundColor: '#F6F7F9',
  },

  /** Cover */
  cover: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  coverTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#E5E7EB',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  username: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  editBtn: {
    marginTop: 14,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  editBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  /** Stats */
  statsRow: {
    marginTop: 12,
    marginHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  dividerV: {
    width: 1,
    height: 28,
    backgroundColor: '#E5E7EB',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  /** Sections */
  section: {
    marginTop: 14,
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  bio: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#EFF6F3',
  },
  tagText: {
    fontSize: 12,
    color: PRIMARY,
    fontWeight: '700',
  },

  /** Quick actions */
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 14,
  },
  actionCard: {
    flex: 1,
    marginRight: 10,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 12,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  actionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EAF5F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  /** Settings list */
  settingItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  logoutBtn: {
    marginTop: 10,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    backgroundColor: '#FFF5F5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },

  /** Bottom nav (optional) */
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    elevation: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
  },
  navItem: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerFab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
