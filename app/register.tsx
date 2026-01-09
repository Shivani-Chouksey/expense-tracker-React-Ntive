
import { Feather } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirm, setConfirm] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [agree, setAgree] = React.useState(false);

  const onSignUp = () => {
    if (!name.trim()) return Alert.alert('Missing name', 'Please enter your full name.');
    if (!email || !email.includes('@')) return Alert.alert('Invalid email', 'Please enter a valid email.');
    if (!password || password.length < 6) return Alert.alert('Weak password', 'Minimum 6 characters required.');
    if (password !== confirm) return Alert.alert('Mismatch', 'Passwords do not match.');
    if (!agree) return Alert.alert('Terms not accepted', 'Please accept Terms & Privacy.');
    // TODO: call your register API
    // router.replace('/(tabs)');
    Alert.alert('Register', 'Account created (UI demo).');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          {/* Name */}
          <LabeledInput
            label="Full Name"
            icon="user"
            value={name}
            onChangeText={setName}
            placeholder="John Appleseed"
          />

          {/* Email */}
          <LabeledInput
            label="Email"
            icon="mail"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Password */}
          <PasswordInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            show={showPassword}
            onToggleShow={() => setShowPassword((s) => !s)}
          />

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm Password"
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Re-enter password"
            show={showConfirm}
            onToggleShow={() => setShowConfirm((s) => !s)}
          />

          {/* Terms */}
          <View style={styles.rowBetween}>
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setAgree((a) => !a)}
            >
              <View style={[styles.checkbox, agree && styles.checkboxChecked]}>
                {agree ? <Feather name="check" size={14} color="#fff" /> : null}
              </View>
              <Text style={styles.checkboxText}>
                I agree to the <Text style={styles.linkText}>Terms</Text> & <Text style={styles.linkText}>Privacy</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up CTA */}
          <TouchableOpacity style={styles.primaryBtn} onPress={onSignUp} activeOpacity={0.9}>
            <Text style={styles.primaryBtnText}>Create Account</Text>
            <Feather name="arrow-right" size={18} color="#ffffff" />
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerLabel}>or sign up with</Text>
            <View style={styles.divider} />
          </View>

          {/* Social row */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn}>
              <Feather name="github" size={18} color="#0F172A" />
              <Text style={styles.socialText}>GitHub</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}>
              <Feather name="globe" size={18} color="#0F172A" />
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}>
              <Feather name="facebook" size={18} color="#0F172A" />
              <Text style={styles.socialText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Footer link */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Link href={'/login'}>Log In</Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** Reusable components */

type LabeledInputProps = {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'words' | 'sentences' | 'characters';
};

function LabeledInput({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'none',
}: LabeledInputProps) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <Feather name={icon} size={18} color="#7A8B99" style={styles.inputIcon} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          style={styles.input}
          placeholderTextColor="#9AA3AF"
        />
      </View>
    </View>
  );
}

type PasswordInputProps = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  show: boolean;
  onToggleShow: () => void;
};

function PasswordInput({
  label,
  value,
  onChangeText,
  placeholder,
  show,
  onToggleShow,
}: PasswordInputProps) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <Feather name="lock" size={18} color="#7A8B99" style={styles.inputIcon} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={!show}
          autoCapitalize="none"
          style={styles.input}
          placeholderTextColor="#9AA3AF"
        />
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={show ? 'Hide password' : 'Show password'}
          style={styles.trailingIcon}
          onPress={onToggleShow}
        >
          <Feather name={show ? 'eye-off' : 'eye'} size={18} color="#7A8B99" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PRIMARY = '#1C8B72';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginTop: 8,
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  inputWrap: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E1E7EC',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 48,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
  },
  trailingIcon: {
    paddingHorizontal: 6,
    height: '100%',
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
  },
  checkboxText: {
    fontSize: 13,
    color: '#334155',
  },
  linkText: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: '700',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 14,
    backgroundColor: PRIMARY,
    marginTop: 10,
    marginBottom: 14,
    gap: 8,
    shadowColor: PRIMARY,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginHorizontal: 8,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E7EC',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  socialText: {
    fontSize: 13,
    color: '#0F172A',
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
    gap: 6,
  },
  footerText: {
    fontSize: 13,
    color: '#6B7280',
  },
  footerLink: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: '700',
  },
});
