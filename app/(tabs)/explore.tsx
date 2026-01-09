
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

type SpendingItem = {
  id: string;
  brand: 'starbucks' | 'transfer' | 'youtube';
  title: string;
  subtitle: string;
  amount: number; // negative for expense
};

const spendingData: SpendingItem[] = [
  { id: 's1', brand: 'starbucks', title: 'Starbucks', subtitle: 'Jan 12, 2022', amount: -150.0 },
  { id: 's2', brand: 'transfer',  title: 'Transfer',  subtitle: 'Yesterday',    amount: -85.0 },
  { id: 's3', brand: 'youtube',   title: 'Youtube',   subtitle: 'Jan 16, 2022', amount: -11.99 },
];

const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

const currency = (n: number) =>
  `${n < 0 ? '-' : ''}$ ${Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const BrandIcon = ({ brand }: { brand: SpendingItem['brand'] }) => {
  switch (brand) {
    case 'starbucks':
      return <MaterialCommunityIcons name="coffee" size={22} color="#0C7A5E" />;
    case 'transfer':
      return <Feather name="repeat" size={22} color="#7A8B99" />;
    case 'youtube':
      return <MaterialCommunityIcons name="youtube" size={22} color="#FF3B3B" />;
    default:
      return <Feather name="circle" size={22} color="#7A8B99" />;
  }
};

/**
 * Simple bezier curve chart with a selected point (May)
 * No external chart library used, built with react-native-svg.
 */
const Chart = () => {
  // Canvas dimensions
  const width = 320;
  const height = 140;

  // Sample points across months (Mar..Sep)
  const points = [
    { x: 10,   y: 110 }, // Mar
    { x: 60,  y: 80  },  // Apr
    { x: 110, y: 95  },  // May (selected)
    { x: 160, y: 60  },  // Jun
    { x: 210, y: 90  },  // Jul
    { x: 260, y: 70  },  // Aug
    { x: 310, y: 85  },  // Sep
  ];

  // Path using simple cubic Bézier segments
  const path = `M ${points[0].x} ${points[0].y}
    C ${points[1].x - 25} ${points[0].y}, ${points[1].x - 25} ${points[1].y}, ${points[1].x} ${points[1].y}
    S ${points[2].x - 10} ${points[2].y}, ${points[2].x} ${points[2].y}
    S ${points[3].x - 10} ${points[3].y}, ${points[3].x} ${points[3].y}
    S ${points[4].x - 10} ${points[4].y}, ${points[4].x} ${points[4].y}
    S ${points[5].x - 10} ${points[5].y}, ${points[5].x} ${points[5].y}
    S ${points[6].x - 10} ${points[6].y}, ${points[6].x} ${points[6].y}
  `;

  const selected = points[2]; // May

  return (
    <View style={styles.chartWrap}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#2AA189" stopOpacity="0.18" />
            <Stop offset="100%" stopColor="#2AA189" stopOpacity="0" />
          </LinearGradient>
        </Defs>

        {/* Area fill under the curve */}
        <Path
          d={`${path} L ${points[6].x} ${height} L ${points[0].x} ${height} Z`}
          fill="url(#fade)"
        />

        {/* Curve */}
        <Path d={path} stroke="#2AA189" strokeWidth={2.2} fill="none" />

        {/* Selected point */}
        <Circle cx={selected.x} cy={selected.y} r={5} fill="#1C8B72" />
      </Svg>

      {/* Floating tooltip for selected point */}
      <View
        style={[
          styles.tooltip,
          { left: selected.x - 30, top: selected.y - 36 },
        ]}
      >
        <Text style={styles.tooltipText}>$1,230</Text>
      </View>

      {/* Vertical dotted guide */}
      <View style={[styles.dottedGuide, { left: selected.x }]}>
        {Array.from({ length: 10 }).map((_, i) => (
          <View key={i} style={styles.dot} />
        ))}
      </View>
    </View>
  );
};

export default function StatisticsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="chevron-left" size={22} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Statistics</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="share-2" size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      {/* Period tabs */}
      <View style={styles.tabsRow}>
        <TouchableOpacity style={[styles.tabItem, styles.tabActive]}>
          <Text style={[styles.tabText, styles.tabTextActive]}>Day</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabText}>Week</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabText}>Month</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabText}>Year</Text>
        </TouchableOpacity>
      </View>

      {/* Expense dropdown (static UI) */}
      <View style={styles.filterRow}>
        <View style={styles.pillSpacer} />
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Expense</Text>
          <Feather name="chevron-down" size={16} color="#0F172A" />
        </TouchableOpacity>
      </View>

      {/* Chart */}
      <Chart />

      {/* Month labels */}
      <View style={styles.monthsRow}>
        {months.map((m, idx) => (
          <Text
            key={m}
            style={[
              styles.monthLabel,
              idx === 2 ? styles.monthActive : null, // May highlighted
            ]}
          >
            {m}
          </Text>
        ))}
      </View>

      {/* Top Spending */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Spending</Text>
        <TouchableOpacity style={styles.sortBtn}>
          <Feather name="sliders" size={16} color="#788493" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={spendingData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item, index }) => (
          <View style={[styles.cardItem, index === 1 ? styles.cardItemActive : null]}>
            <View style={styles.cardLeft}>
              <View style={styles.brandIconWrap}>
                <BrandIcon brand={item.brand} />
              </View>
              <View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
            </View>
            <Text style={styles.cardAmount}>{currency(item.amount)}</Text>
          </View>
        )}
        ListFooterComponent={<View style={{ height: 8 }} />}
      />

      {/* Bottom Nav (static) */}
      {/* <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="home" size={22} color="#9AA3AF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="bar-chart-2" size={22} color="#1C8B72" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="bookmark" size={22} color="#9AA3AF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={22} color="#9AA3AF" />
        </TouchableOpacity>
      </View> */}
    </SafeAreaView>
  );
}

const PRIMARY = '#1C8B72';
const ACCENT = '#2AA189';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },

  // Header
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 12,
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

  // Tabs
  tabsRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tabItem: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#E8EEF2',
    marginRight: 10,
  },
  tabText: {
    fontSize: 13,
    color: '#0F172A',
    opacity: 0.7,
  },
  tabActive: {
    backgroundColor: PRIMARY,
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // Filter row
  filterRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillSpacer: {
    width: 64,
    height: 32,
    borderRadius: 10,
    backgroundColor: PRIMARY,
    opacity: 0.0, // invisible spacer to keep layout similar to design
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E1E7EC',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 36,
    gap: 8,
  },
  dropdownText: {
    fontSize: 13,
    color: '#0F172A',
  },

  // Chart
  chartWrap: {
    marginTop: 10,
    marginHorizontal: 12,
    paddingHorizontal: 4,
    paddingBottom: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'visible',
  },
  tooltip: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#E9F7F2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CFEFE8',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tooltipText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: '600',
  },
  dottedGuide: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    alignItems: 'center',
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#BBDCD3',
    marginVertical: 4,
  },

  // Months
  monthsRow: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -6,
    marginBottom: 10,
  },
  monthLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  monthActive: {
    color: PRIMARY,
    fontWeight: '700',
  },

  // Section
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  sortBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#EEF3F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Cards
  cardItem: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    // soft shadow
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  cardItemActive: {
    backgroundColor: PRIMARY,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  cardAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },

  // Bottom Nav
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
});
