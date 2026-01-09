
// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import React from 'react';
// import {
//   FlatList,
//   Image,
//   Platform,
//   SafeAreaView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';

// type Transaction = {
//   id: string;
//   name: string;
//   icon: 'upwork' | 'transfer' | 'paypal' | 'youtube';
//   dateLabel: string;
//   amount: number; // positive for income, negative for expense
// };

// type Contact = {
//   id: string;
//   name: string;
//   avatar: string;
// };

// const transactions: Transaction[] = [
//   { id: '1', name: 'Upwork', icon: 'upwork', dateLabel: 'Today', amount: 850.0 },
//   { id: '2', name: 'Transfer', icon: 'transfer', dateLabel: 'Yesterday', amount: -85.0 },
//   { id: '3', name: 'Paypal', icon: 'paypal', dateLabel: 'Jan 30, 2022', amount: 1406.0 },
//   { id: '4', name: 'Youtube', icon: 'youtube', dateLabel: 'Jan 16, 2022', amount: -11.99 },
// ];

// const contacts: Contact[] = [
//   { id: 'c1', name: 'Ava', avatar: 'https://i.pravatar.cc/100?img=1' },
//   { id: 'c2', name: 'Liam', avatar: 'https://i.pravatar.cc/100?img=2' },
//   { id: 'c3', name: 'Noah', avatar: 'https://i.pravatar.cc/100?img=3' },
//   { id: 'c4', name: 'Emma', avatar: 'https://i.pravatar.cc/100?img=4' },
// ];

// const currency = (n: number) =>
//   `${n < 0 ? '-' : ''} ₹ ${Math.abs(n).toLocaleString(undefined, {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// const getIcon = (key: Transaction['icon']) => {
//   switch (key) {
//     case 'upwork':
//       return <MaterialCommunityIcons name="briefcase" size={22} color="#4CAF50" />;
//     case 'transfer':
//       return <Feather name="repeat" size={22} color="#888" />;
//     case 'paypal':
//       return <MaterialCommunityIcons name="trending-up" size={22} color="#1A73E8" />;
//     case 'youtube':
//       return <MaterialCommunityIcons name="youtube" size={22} color="#FF3B3B" />;
//     default:
//       return <Feather name="circle" size={22} color="#888" />;
//   }
// };

// export default function HomeScreen() {
//   const totalBalance = 2548.0;
//   const income = 1840.0;
//   const expenses = 284.0;

//   return (
//     <SafeAreaView style={styles.safe}>
//       <StatusBar barStyle="light-content" />
//       <FlatList
//         data={transactions}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ paddingBottom: 120 }}
//         ListHeaderComponent={
//           <>
//             {/* Balance Card (no gradient lib: layered overlays) */}
//             <View style={styles.cardContainer}>
//               <View style={styles.cardBase}>
//                 {/* Decorative layers to emulate gradient */}
//                 <View style={styles.overlayTop} />
//                 <View style={styles.overlayBottom} />
//                 <View style={styles.overlayBlobLeft} />
//                 <View style={styles.overlayBlobRight} />

//                 {/* Card content */}
//                 <View style={styles.cardHeader}>
//                   <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                     <Feather name="wifi" size={16} color="#E9F7F2" style={{ opacity: 0.9, marginRight: 8 }} />
//                     <Feather name="battery" size={16} color="#E9F7F2" style={{ opacity: 0.9 }} />
//                   </View>
//                   <Feather name="settings" size={18} color="#FFFFFF" />
//                 </View>

//                 <View style={{ marginTop: 24 }}>
//                   <Text style={styles.greeting}>Good afternoon,</Text>
//                   <Text style={styles.username}>Enjelin Morgeana</Text>
//                 </View>

//                 <View style={styles.totalRow}>
//                   <Text style={styles.totalLabel}>Total Balance</Text>
//                   <Feather name="chevron-up" size={18} color="#CFEFE8" />
//                 </View>

//                 <Text style={styles.totalValue}>{currency(totalBalance)}</Text>

//                 <View style={styles.ieRow}>
//                   <View style={styles.ieItem}>
//                     <View style={styles.ieDot} />
//                     <Text style={styles.ieTitle}>Income</Text>
//                     <Text style={styles.ieAmount}>{currency(income)}</Text>
//                   </View>
//                   <View style={styles.ieItem}>
//                     <Ionicons name="remove-outline" size={14} color="#CFEFE8" style={{ marginRight: 6 }} />
//                     <Text style={styles.ieTitle}>Expenses</Text>
//                     <Text style={styles.ieAmount}>{currency(expenses)}</Text>
//                   </View>
//                 </View>

//                 <TouchableOpacity style={styles.cardAction}>
//                   <Feather name="more-horizontal" size={20} color="white" />
//                 </TouchableOpacity>
//               </View>

//               {/* Soft shadow under the card */}
//               <View style={styles.cardShadow} />
//             </View>
//             <TouchableOpacity style={styles.add}>
//               <Text >Add</Text>
//             </TouchableOpacity>
//             {/* Transactions Header */}
//             <View style={styles.sectionHeader}>
//               <Text style={styles.sectionTitle}>Transactions History</Text>
//               <TouchableOpacity>
//                 <Text style={styles.seeAll}>See all</Text>
//               </TouchableOpacity>
//             </View>
//           </>
//         }
//         renderItem={({ item }) => (
//           <View style={styles.txRow}>
//             <View style={styles.txLeft}>
//               <View style={styles.txIcon}>{getIcon(item.icon)}</View>
//               <View>
//                 <Text style={styles.txName}>{item.name}</Text>
//                 <Text style={styles.txDate}>{item.dateLabel}</Text>
//               </View>
//             </View>
//             <Text style={[styles.txAmount, item.amount >= 0 ? styles.positive : styles.negative]}>
//               {item.amount >= 0 ? `+ ${currency(item.amount)}` : `${currency(item.amount)}`}
//             </Text>
//           </View>
//         )}
//         ListFooterComponent={
//           <>
//             {/* Send Again */}
//             <View style={styles.sectionHeader}>
//               <Text style={styles.sectionTitle}>Send Again</Text>
//               <TouchableOpacity>
//                 <Text style={styles.seeAll}>See all</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.contactsRow}>
//               <FlatList
//                 data={contacts}
//                 keyExtractor={(c) => c.id}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 contentContainerStyle={{ paddingHorizontal: 16 }}
//                 renderItem={({ item }) => (
//                   <View style={styles.avatarWrap}>
//                     <Image source={{ uri: item.avatar }} style={styles.avatar} />
//                     <Text style={styles.avatarLabel} numberOfLines={1}>
//                       {item.name}
//                     </Text>
//                   </View>
//                 )}
//                 ListHeaderComponent={
//                   <TouchableOpacity style={styles.addCircle}>
//                     <Feather name="plus" size={24} color="#fff" />
//                   </TouchableOpacity>
//                 }
//               />
//             </View>
//           </>
//         }
//       />


//     </SafeAreaView>
//   );
// }

// const CARD_GREEN = '#1C8B72';
// const CARD_GREEN_DARK = '#176E5E';
// const CARD_ACCENT = '#2AA189';

// const styles = StyleSheet.create({
//   add: {
//     position: "absolute",
//     width: 55,
//     height: 55,
//     backgroundColor: CARD_ACCENT,
//     color: "white",
//     borderRadius: "100%",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     opacity: 1,
//     bottom:40,
//     right:0
//   },
//   safe: {
//     // flex: 1,
//     backgroundColor: '#F6F7F9',
//   },

//   // Card container
//   cardContainer: {
//     paddingHorizontal: 16,
//     marginTop: 8,
//   },

//   // Card base (solid color) + subtle gradient-ish overlays
//   cardBase: {
//     borderRadius: 18,
//     padding: 16,
//     minHeight: 190,
//     backgroundColor: CARD_GREEN,
//     overflow: 'hidden', // important for overlays
//   },

//   // Overlay layers (no gradient lib)
//   overlayTop: {
//     position: 'absolute',
//     top: -30,
//     left: -40,
//     width: 220,
//     height: 140,
//     borderRadius: 22,
//     backgroundColor: '#FFFFFF',
//     opacity: 0.08,
//     transform: [{ rotate: '-12deg' }],
//   },
//   overlayBottom: {
//     position: 'absolute',
//     bottom: -24,
//     right: -36,
//     width: 240,
//     height: 120,
//     borderRadius: 22,
//     backgroundColor: CARD_GREEN_DARK,
//     opacity: 0.25,
//     transform: [{ rotate: '10deg' }],
//   },
//   overlayBlobLeft: {
//     position: 'absolute',
//     top: 60,
//     left: 20,
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: CARD_ACCENT,
//     opacity: 0.18,
//     filter: Platform.OS === 'web' ? 'blur(8px)' : undefined,
//   },
//   overlayBlobRight: {
//     position: 'absolute',
//     top: 18,
//     right: 26,
//     width: 52,
//     height: 52,
//     borderRadius: 26,
//     backgroundColor: '#FFFFFF',
//     opacity: 0.12,
//     filter: Platform.OS === 'web' ? 'blur(6px)' : undefined,
//   },

//   // Card content
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   greeting: {
//     color: '#E6F7F2',
//     fontSize: 13,
//     opacity: 0.9,
//   },
//   username: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '600',
//     marginTop: 2,
//   },
//   totalRow: {
//     marginTop: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   totalLabel: {
//     color: '#D1F2EA',
//     fontSize: 12,
//     marginRight: 6,
//   },
//   totalValue: {
//     color: '#FFFFFF',
//     fontSize: 28,
//     fontWeight: '700',
//     letterSpacing: 0.2,
//     marginTop: 4,
//   },
//   ieRow: {
//     marginTop: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   ieItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   ieDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#CFEFE8',
//     marginRight: 6,
//   },
//   ieTitle: {
//     color: '#DDF6F0',
//     fontSize: 12,
//     marginRight: 8,
//   },
//   ieAmount: {
//     color: '#FFFFFF',
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   cardAction: {
//     position: 'absolute',
//     right: 16,
//     bottom: 16,
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     borderRadius: 12,
//   },
//   cardShadow: {
//     height: 10,
//     marginHorizontal: 28,
//     marginTop: -6,
//     borderRadius: 12,
//     backgroundColor: '#D9EDE7',
//     opacity: 0.6,
//     shadowColor: '#000',
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 6 },
//     elevation: 2,
//   },

//   // Sections
//   sectionHeader: {
//     paddingHorizontal: 16,
//     paddingTop: 18,
//     paddingBottom: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-end',
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#0F172A',
//   },
//   seeAll: {
//     fontSize: 13,
//     color: '#7C8B98',
//   },

//   // Transactions
//   txRow: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   txLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   txIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#F1F5F9',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   txName: {
//     fontSize: 15,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   txDate: {
//     fontSize: 12,
//     color: '#6B7280',
//     marginTop: 2,
//   },
//   txAmount: {
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   positive: {
//     color: '#16A34A',
//   },
//   negative: {
//     color: '#DC2626',
//   },

//   // Contacts
//   contactsRow: {
//     paddingVertical: 10,
//   },
//   avatarWrap: {
//     alignItems: 'center',
//     marginRight: 16,
//   },
//   avatar: {
//     width: 54,
//     height: 54,
//     borderRadius: 27,
//     backgroundColor: '#E5E7EB',
//   },
//   avatarLabel: {
//     marginTop: 6,
//     fontSize: 12,
//     color: '#334155',
//     maxWidth: 60,
//     textAlign: 'center',
//   },
//   addCircle: {
//     width: 54,
//     height: 54,
//     borderRadius: 27,
//     backgroundColor: CARD_GREEN,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 16,
//     shadowColor: CARD_GREEN,
//     shadowOpacity: 0.25,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 6,
//   },

//   // Bottom Bar
//   bottomBar: {
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     bottom: 0,
//     height: 72,
//     backgroundColor: '#FFFFFF',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     shadowColor: '#000',
//     shadowOpacity: 0.06,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: -2 },
//     elevation: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     paddingHorizontal: 24,
//   },
//   navItem: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   centerFab: {
//     width: 58,
//     height: 58,
//     borderRadius: 29,
//     backgroundColor: CARD_GREEN,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 18,
//     shadowColor: CARD_GREEN,
//     shadowOpacity: 0.35,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 6 },
//     elevation: 8,
//   },
// });

import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

/** ----------------------
 * Types & sample data
 * ---------------------- */

type TxType = 'income' | 'expense';

type Transaction = {
  id: string;
  title: string;
  amount: number;      // positive for income, negative for expense
  date: string;        // ISO or label
  categoryId?: string;
  personId?: string;
  note?: string;
};

type Category = { id: string; name: string; color: string; icon?: string };
type Person = { id: string; name: string; avatar?: string };

const initialCategories: Category[] = [
  { id: 'c1', name: 'Salary', color: '#16A34A', icon: 'wallet' },
  { id: 'c2', name: 'Food', color: '#EF4444', icon: 'coffee' },
  { id: 'c3', name: 'Transport', color: '#0EA5E9', icon: 'car' },
  { id: 'c4', name: 'Shopping', color: '#F59E0B', icon: 'shopping-bag' },
];

const initialPeople: Person[] = [
  { id: 'p1', name: 'Ava', avatar: 'https://i.pravatar.cc/100?img=1' },
  { id: 'p2', name: 'Liam', avatar: 'https://i.pravatar.cc/100?img=2' },
  { id: 'p3', name: 'Noah', avatar: 'https://i.pravatar.cc/100?img=3' },
  { id: 'p4', name: 'Emma', avatar: 'https://i.pravatar.cc/100?img=4' },
];

const initialTxs: Transaction[] = [
  { id: 't1', title: 'Salary', amount: 35000, date: '2026-01-01', categoryId: 'c1' },
  { id: 't2', title: 'Starbucks', amount: -150, date: '2026-01-02', categoryId: 'c2', personId: 'p1' },
  { id: 't3', title: 'Metro', amount: -50, date: '2026-01-03', categoryId: 'c3' },
  { id: 't4', title: 'Amazon', amount: -1200, date: '2026-01-05', categoryId: 'c4' },
];

/** ----------------------
 * Helpers
 * ---------------------- */

const currency = (n: number, symbol = '₹') =>
  `${symbol} ${Math.abs(n).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

/** ----------------------
 * Chart (simple bezier demo)
 * ---------------------- */
const MiniChart = ({ data }: { data: number[] }) => {
  const width = 320;
  const height = 90;
  // Map data to points
  const stepX = width / (data.length - 1);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const scaleY = (val: number) => {
    // higher value -> lower y (top)
    return height - ((val - min) / (max - min || 1)) * (height - 10) - 5;
  };
  const points = data.map((y, i) => ({ x: i * stepX, y: scaleY(y) }));

  // build path
  const d = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const c1x = prev.x + stepX / 2;
    const c1y = prev.y;
    const c2x = p.x - stepX / 2;
    const c2y = p.y;
    return `${acc} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p.x} ${p.y}`;
  }, '');

  return (
    <View style={styles.chartWrap}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#2AA189" stopOpacity="0.14" />
            <Stop offset="100%" stopColor="#2AA189" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill="url(#fade)" />
        <Path d={d} stroke="#2AA189" strokeWidth={2} fill="none" />
        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={1.6} fill="#1C8B72" />
        ))}
      </Svg>
    </View>
  );
};

/** ----------------------
 * Main Screen
 * ---------------------- */
export default function AccountDashboard() {
  const [transactions, setTransactions] = React.useState<Transaction[]>(initialTxs);
  const [categories, setCategories] = React.useState<Category[]>(initialCategories);
  const [people, setPeople] = React.useState<Person[]>(initialPeople);

  const [filter, setFilter] = React.useState<'all' | TxType>('all');
  const [categoryFilter, setCategoryFilter] = React.useState<string | null>(null);

  // Add Transaction modal state
  const [modalVisible, setModalVisible] = React.useState(false);
  const [formType, setFormType] = React.useState<TxType>('expense');
  const [formAmount, setFormAmount] = React.useState<string>('');
  const [formTitle, setFormTitle] = React.useState<string>('');
  const [formDate, setFormDate] = React.useState<string>(new Date().toISOString());
  const [formCategoryId, setFormCategoryId] = React.useState<string | undefined>(undefined);
  const [formPersonId, setFormPersonId] = React.useState<string | undefined>(undefined);
  const [formNote, setFormNote] = React.useState<string>('');

  // Derived totals
  const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
  const balance = income + expense;

  // Filtered list
  const visibleTxs = transactions.filter(t => {
    const typeMatch = filter === 'all' ? true : filter === 'income' ? t.amount > 0 : t.amount < 0;
    const catMatch = categoryFilter ? t.categoryId === categoryFilter : true;
    return typeMatch && catMatch;
  });

  /** Add transaction handler */
  const onConfirmAdd = () => {
    const amt = parseFloat(formAmount.replace(/[^\d.-]/g, ''));
    if (!formTitle.trim()) return Alert.alert('Add transaction', 'Please enter a title.');
    if (!amt || isNaN(amt)) return Alert.alert('Add transaction', 'Please enter a valid amount.');
    const amount = formType === 'income' ? Math.abs(amt) : -Math.abs(amt);

    const newTx: Transaction = {
      id: Math.random().toString(36).slice(2),
      title: formTitle.trim(),
      amount,
      date: formDate,
      categoryId: formCategoryId,
      personId: formPersonId,
      note: formNote.trim(),
    };
    setTransactions(prev => [newTx, ...prev]);
    setModalVisible(false);
    // reset
    setFormAmount('');
    setFormTitle('');
    setFormNote('');
  };

  /** Add category */
  const addCategory = (name: string) => {
    const id = Math.random().toString(36).slice(2);
    setCategories(prev => [...prev, { id, name, color: '#64748B' }]);
  };

  /** Add person */
  const addPerson = (name: string) => {
    const id = Math.random().toString(36).slice(2);
    setPeople(prev => [...prev, { id, name }]);
  };

  /** Android SMS import (stub) */
  const onImportFromSMS = async () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Unavailable', 'SMS import is available on Android only.');
      return;
    }
    /**
     * You can implement SMS import with:
     * - react-native-get-sms-android: query inbox for bank alerts
     * - react-native-permissions: request READ_SMS permission
     *
     * Example (bare workflow):
     *   const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_SMS);
     *   if (granted === PermissionsAndroid.RESULTS.GRANTED) {
     *     SmsAndroid.list(
     *       JSON.stringify({ box: 'inbox', maxCount: 50 }),
     *       (fail) => console.log('fail', fail),
     *       (count, smsList) => {
     *         const arr = JSON.parse(smsList) as { address: string; body: string; date_ms: number }[];
     *         // Parse messages with regex patterns for your banks (amount, debit/credit, merchant)
     *         // Map to transactions, then setTransactions([...parsed, ...transactions])
     *       }
     *     );
     *   }
     */
    Alert.alert('Import', 'Hook up Android SMS import in bare workflow/dev client.');
  };

  /** Chart demo values (daily net amounts for the last 7 entries) */
  const chartVals = transactions
    .slice(0, 7)
    .map(t => t.amount)
    .reverse()
    .map((n, i, arr) => arr.slice(0, i + 1).reduce((s, v) => s + v, 0));

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={visibleTxs}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListHeaderComponent={
          <>
            {/* Overview Card */}
            <View style={styles.cardContainer}>
              <View style={styles.cardBase}>
                <View style={styles.cardHeader}>
                  <Text style={styles.headerTitle}>Accounts Overview</Text>
                  <TouchableOpacity onPress={onImportFromSMS} style={styles.iconBtn}>
                    <Feather name="download" size={18} color="#0F172A" />
                  </TouchableOpacity>
                </View>

                <View style={styles.totalsRow}>
                  <TotalChip label="Balance" value={currency(balance)} />
                  <TotalChip label="Incoming" value={currency(income)} positive />
                  <TotalChip label="Outgoing" value={currency(Math.abs(expense))} negative />
                </View>

                {/* <MiniChart data={chartVals.length ? chartVals : [0, 1, 0.5, 1.2, 0.6, 1.1, 0.9]} /> */}
              </View>
            </View>

            {/* Filters */}
            <View style={styles.filtersRow}>
              <FilterPill label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
              <FilterPill label="Income" active={filter === 'income'} onPress={() => setFilter('income')} />
              <FilterPill label="Expense" active={filter === 'expense'} onPress={() => setFilter('expense')} />
            </View>

            {/* Category chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
              <Chip
                text="All Categories"
                active={!categoryFilter}
                onPress={() => setCategoryFilter(null)}
              />
              {categories.map(c => (
                <Chip
                  key={c.id}
                  text={c.name}
                  color={c.color}
                  active={categoryFilter === c.id}
                  onPress={() => setCategoryFilter(c.id)}
                />
              ))}
              <TouchableOpacity style={styles.addChip} onPress={() => addCategory(`Category ${categories.length + 1}`)}>
                <Feather name="plus" size={16} color="#1C8B72" />
                <Text style={styles.addChipText}>Add</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* People scroller */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>People</Text>
              <TouchableOpacity onPress={() => addPerson(`Person ${people.length + 1}`)}>
                <Text style={styles.seeAll}>Add Person</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
              {people.map(p => (
                <View key={p.id} style={styles.avatarWrap}>
                  {p.avatar ? (
                    <Image source={{ uri: p.avatar }} style={styles.avatar} />
                  ) : (
                    <View style={[styles.avatar, { backgroundColor: '#E5E7EB' }]} />
                  )}
                  <Text style={styles.avatarLabel} numberOfLines={1}>{p.name}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Transactions header */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Transactions</Text>
              <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Text style={styles.seeAll}>Add</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <TxRow
            item={item}
            category={categories.find(c => c.id === item.categoryId)}
            person={people.find(p => p.id === item.personId)}
          />
        )}
      />

      {/* Floating Add button */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)} activeOpacity={0.9}>
        <Feather name="plus" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Add Transaction Modal */}
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Transaction</Text>

            {/* Type toggle */}
            <View style={styles.typeRow}>
              <TypeToggle label="Expense" active={formType === 'expense'} onPress={() => setFormType('expense')} />
              <TypeToggle label="Income" active={formType === 'income'} onPress={() => setFormType('income')} />
            </View>

            {/* Amount */}
            <Label>Amount</Label>
            <TextInput
              value={formAmount}
              onChangeText={setFormAmount}
              placeholder="0"
              keyboardType="decimal-pad"
              style={styles.input}
              placeholderTextColor="#9AA3AF"
            />

            {/* Title */}
            <Label>Title</Label>
            <TextInput
              value={formTitle}
              onChangeText={setFormTitle}
              placeholder="e.g. Lunch / Salary"
              style={styles.input}
              placeholderTextColor="#9AA3AF"
            />

            {/* Category picker (simple pills) */}
            <Label>Category</Label>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categories.map(c => (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.catPill, formCategoryId === c.id ? { backgroundColor: c.color } : null]}
                  onPress={() => setFormCategoryId(c.id)}
                >
                  <Text style={[styles.catText, formCategoryId === c.id ? { color: '#fff' } : { color: '#334155' }]}>
                    {c.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Person picker */}
            <Label>Person</Label>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {people.map(p => (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.personPill, formPersonId === p.id ? { borderColor: '#1C8B72' } : null]}
                  onPress={() => setFormPersonId(p.id)}
                >
                  <Text style={[styles.personText, formPersonId === p.id ? { color: '#1C8B72' } : { color: '#334155' }]}>
                    {p.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Note */}
            <Label>Note</Label>
            <TextInput
              value={formNote}
              onChangeText={setFormNote}
              placeholder="Add a note (optional)"
              style={[styles.input, { height: 80 }]}
              multiline
              placeholderTextColor="#9AA3AF"
            />

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={onConfirmAdd}>
                <Text style={styles.confirmText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/** ----------------------
 * UI pieces
 * ---------------------- */

function TxRow({ item, category, person }: { item: Transaction; category?: Category; person?: Person }) {
  const positive = item.amount > 0;
  return (
    <View style={styles.txRow}>
      <View style={styles.txLeft}>
        <View style={styles.txIcon}>
          {category?.icon ? (
            <Feather name={(category.icon as any) ?? 'circle'} size={20} color={category?.color ?? '#7A8B99'} />
          ) : (
            <MaterialCommunityIcons name="receipt-outline" size={20} color="#7A8B99" />
          )}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.txTitle}>{item.title}</Text>
          <Text style={styles.txMeta}>
            {formatDate(item.date)}
            {person ? ` • ${person.name}` : ''}
            {category ? ` • ${category.name}` : ''}
          </Text>
        </View>
      </View>
      <Text style={[styles.txAmount, positive ? styles.positive : styles.negative]}>
        {positive ? `+ ${currency(item.amount)}` : `- ${currency(Math.abs(item.amount))}`}
      </Text>
    </View>
  );
}

function TotalChip({ label, value, positive, negative }: { label: string; value: string; positive?: boolean; negative?: boolean }) {
  return (
    <View style={styles.totalChip}>
      <Text style={styles.totalLabel}>{label}</Text>
      <Text style={[styles.totalValue, positive ? styles.positive : negative ? styles.negative : null]}>{value}</Text>
    </View>
  );
}

function FilterPill({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.filterPill, active ? { backgroundColor: '#1C8B72' } : null]}
    >
      <Text style={[styles.filterText, active ? { color: '#fff' } : null]}>{label}</Text>
    </TouchableOpacity>
  );
}

function Chip({ text, onPress, active, color }: { text: string; onPress: () => void; active?: boolean; color?: string }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        active ? { backgroundColor: color ?? '#1C8B72' } : null,
      ]}
    >
      <Text style={[styles.chipText, active ? { color: '#fff' } : { color: '#334155' }]}>{text}</Text>
    </TouchableOpacity>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

function TypeToggle({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.typeToggle, active ? { backgroundColor: '#1C8B72' } : null]}
    >
      <Text style={[styles.typeText, active ? { color: '#fff' } : null]}>{label}</Text>
    </TouchableOpacity>
  );
}

/** ----------------------
 * Styles
 * ---------------------- */

const PRIMARY = '#1C8B72';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F7F9' },

  cardContainer: { paddingHorizontal: 16, marginTop: 8 },
  cardBase: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  iconBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF3F6' },

  totalsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  totalChip: { flex: 1, marginRight: 8, backgroundColor: '#F8FAFC', borderRadius: 12, padding: 10 },
  totalLabel: { fontSize: 12, color: '#6B7280' },
  totalValue: { marginTop: 2, fontSize: 16, fontWeight: '700', color: '#0F172A' },

  chartWrap: { marginTop: 10, alignItems: 'center', justifyContent: 'center' },

  filtersRow: { paddingHorizontal: 16, flexDirection: 'row', gap: 8, marginTop: 12,marginBottom:4 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: '#E8EEF2' },
  filterText: { fontSize: 12, color: '#0F172A', fontWeight: '600' },

  sectionHeader: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  seeAll: { fontSize: 13, color: '#7C8B98' },

  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: '#EEF3F6', marginRight: 8 },
  chipText: { fontSize: 12, fontWeight: '700' },
  addChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: '#EAF5F2' },
  addChipText: { marginLeft: 6, color: '#1C8B72', fontWeight: '700' },

  avatarWrap: { alignItems: 'center', marginRight: 16 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#E5E7EB' },
  avatarLabel: { marginTop: 6, fontSize: 12, color: '#334155', maxWidth: 60, textAlign: 'center' },

  txRow: { paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  txLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  txIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  txTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  txMeta: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  txAmount: { fontSize: 14, fontWeight: '700' },
  positive: { color: '#16A34A' },
  negative: { color: '#DC2626' },

  fab: {
    position: 'absolute', right: 18, bottom: 20,
    width: 58, height: 58, borderRadius: 29,
    backgroundColor: PRIMARY, alignItems: 'center', justifyContent: 'center',
    shadowColor: PRIMARY, shadowOpacity: 0.35, shadowRadius: 8, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },

  /** Modal */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'flex-end', padding: 16 },
  modalCard: {
    width: '100%', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', textAlign: 'center', marginBottom: 10 },

  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  typeToggle: { flex: 1, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF3F6' },
  typeText: { fontSize: 13, fontWeight: '700', color: '#0F172A' },

  label: { fontSize: 12, color: '#6B7280', marginTop: 10, marginBottom: 6 },
  input: {
    height: 48, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1E7EC',
    paddingHorizontal: 10, fontSize: 14, color: '#0F172A',
  },

  catPill: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10, marginRight: 8, backgroundColor: '#EEF3F6' },
  catText: { fontSize: 12, fontWeight: '700' },

  personPill: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10, marginRight: 8, borderWidth: 1, borderColor: '#E1E7EC', backgroundColor: '#FFFFFF' },
  personText: { fontSize: 12, fontWeight: '700' },

  actionsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  cancelBtn: { flex: 1, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  cancelText: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  confirmBtn: { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: PRIMARY },
  confirmText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
});
