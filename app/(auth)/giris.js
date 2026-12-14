
import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from 'firebase/auth';

import { auth } from '../../config/firebase';
import { COLORS } from '../../constants/theme';

import {
  Sayfa,
  Baslik,
  Yazi,
  Alan,
  Kart,
  Buton,
} from '../../components/UI';

export default function Giris() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function girisYap() {
    if (!email.trim() || !password) {
      Alert.alert(
        'تنبيه',
        'من فضلك أدخلي البريد الإلكتروني وكلمة المرور.'
      );
      return;
    }

    setBusy(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
    } catch (error) {
      Alert.alert(
        'فشل تسجيل الدخول',
        'تأكدي من البريد الإلكتروني وكلمة المرور.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function sifreSifirla() {
    if (!email.trim()) {
      Alert.alert(
        'تنبيه',
        'اكتبي البريد الإلكتروني أولاً.'
      );
      return;
    }

    setBusy(true);

    try {
      await sendPasswordResetEmail(
        auth,
        email.trim()
      );

      Alert.alert(
        'تم إرسال الطلب',
        'لو البريد مسجل، هتوصلك رسالة لإعادة تعيين كلمة المرور.'
      );
    } catch (error) {
      Alert.alert(
        'تعذر تنفيذ الطلب',
        'تأكدي من البريد الإلكتروني وحاولي مرة أخرى.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Sayfa
      style={{
        flexGrow: 1,
        justifyContent: 'center',
      }}
    >
      <Baslik
        style={{
          fontSize: 65,
          textAlign: 'center',
        }}
      >
        StepNova
      </Baslik>

      <Yazi style={{ textAlign: 'center' }}>
        Her adım, yeni bir başlangıç.
      </Yazi>

      <Kart>
        <Baslik>Hoş geldin</Baslik>

        <Alan
          etiket="E-posta adresi"
          placeholder="E-posta adresini gir"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Alan
          etiket="Şifre"
          placeholder="Şifreni gir"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Buton
          baslik={
            busy ? 'İşlem yapılıyor...' : 'Giriş Yap'
          }
          disabled={busy}
          onPress={girisYap}
        />

        <Buton
          baslik="Şifremi Unuttum"
          renk={COLORS.lavender}
          metinRengi={COLORS.text}
          disabled={busy}
          onPress={sifreSifirla}
        />

        <Buton
          baslik="Yeni Hesap Oluştur"
          renk={COLORS.accent}
          disabled={busy}
          onPress={() => router.push('/kayit')}
        />
      </Kart>
    </Sayfa>
  );
}
