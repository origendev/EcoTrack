import React, { useCallback, useState, useEffect } from "react"
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ActivityIndicator, Dimensions } from "react-native"
import { useSignIn, useOAuth } from "@clerk/clerk-expo"
import { useNavigation } from "@react-navigation/native";
import * as WebBrowser from "expo-web-browser"
import * as Linking from "expo-linking"
import { Ionicons } from "@expo/vector-icons"
WebBrowser.maybeCompleteAuthSession();
const { width } = Dimensions.get("window")

export default function SignInScreen() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" })
 

  const [emailAddress, setEmailAddress] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [needsOtp, setNeedsOtp] = useState(false)
  const [code, setCode] = useState("")
  
  const onGoogleSignIn = useCallback(async () => {
    try {
      const { createdSessionId, setActive: setActiveSession } = await startOAuthFlow({
        redirectUrl: Linking.createURL("/"),
      })
    if (createdSessionId) {
  await setActiveSession!({ session: createdSessionId });
}
    } catch (err: any) {
      console.error("OAuth error:", err)
      setError(err.message || "Google sign-in failed")
    }
  }, [startOAuthFlow])

  const onSignInPress = async () => {
    if (!isLoaded) return
    setLoading(true)
    setError("")
    try {
      const completeSignIn = await signIn.create({
        identifier: emailAddress,
        password,
      })
   await setActive({
  session: completeSignIn.createdSessionId,
});
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2))
      const codeError = err.errors?.[0]?.code
      if (codeError === "strategy_for_user_invalid") {
        try {
          await signIn.create({ identifier: emailAddress })
          const emailFactor: any = signIn.supportedFirstFactors?.find((f: any) => f.strategy === "email_code")
          await signIn.prepareFirstFactor({ strategy: "email_code", emailAddressId: emailFactor?.emailAddressId || "" })
          setNeedsOtp(true)
          setError("")
        } catch (otpErr: any) {
          setError(otpErr.errors?.[0]?.message || "Failed to send OTP")
        }
      } else {
        setError(err.errors?.[0]?.message || "Failed to sign in")
      }
    } finally {
      setLoading(false)
    }
  }

  const onVerifyOtp = async () => {
    if (!isLoaded) return
    setLoading(true)
    setError("")
    try {
      const completeSignIn = await signIn.attemptFirstFactor({ strategy: "email_code", code })
   if (completeSignIn.status === "complete") {
  await setActive({
    session: completeSignIn.createdSessionId,
  });
}
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Invalid OTP code")
    } finally {
      setLoading(false)
    }
  }
const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.formSafeArea}>
      {/* <View style={styles.formHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => setViewMode("landing")}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
      </View>
       */}
      <View style={styles.formContainer}>
        <View style={styles.formTitleContainer}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.googleButton} onPress={onGoogleSignIn}>
          <Ionicons name="logo-google" size={20} color="#374151" style={{ marginRight: 8 }} />
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {needsOtp ? (
          <>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Verification Code</Text>
              <TextInput
                style={styles.input}
                value={code}
                onChangeText={setCode}
                placeholder="Enter 6-digit code"
                keyboardType="number-pad"
              />
            </View>


            <TouchableOpacity style={styles.primaryButtonForm} onPress={onVerifyOtp} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Verify & Sign In</Text>}
            </TouchableOpacity>

    
          </>
        ) : (
          <>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={emailAddress}
                onChangeText={setEmailAddress}
                placeholder="you@example.com"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
              />
            </View>

            <TouchableOpacity style={styles.primaryButtonForm} onPress={onSignInPress} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Sign In</Text>}
            </TouchableOpacity>
          </>
        )}

        

       {/*  <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/sign-up")}>
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View> */}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  // Landing Page Styles
  landingWrapper: { flex: 1, backgroundColor: "#ffffff" },
  bgShape: {
    position: "absolute",
    top: 0,
    left: -width * 0.5,
    width: width * 2,
    height: width * 1.5,
    backgroundColor: "#ecfdf5",
    borderBottomLeftRadius: width,
    borderBottomRightRadius: width,
  },
  landingContainer: { flex: 1, justifyContent: "space-between" },
  landingContent: { flex: 1, alignItems: "center", paddingTop: 40, paddingHorizontal: 24 },
  logoContainer: { flexDirection: "row", alignItems: "center", marginBottom: 32 },
  logoIconBg: { backgroundColor: "#10b981", width: 44, height: 44, borderRadius: 12, justifyContent: "center", alignItems: "center", marginRight: 10 },
  logoText: { fontSize: 28, fontWeight: "800", color: "#064e3b" },
  heroTextContainer: { alignItems: "center", marginBottom: 40 },
  heroTitle: { fontSize: 32, fontWeight: "800", color: "#111827", textAlign: "center", marginBottom: 8 },
  heroSubtitle: { fontSize: 18, color: "#4b5563", textAlign: "center", fontWeight: "500" },
  
  illustrationContainer: { flex: 1, justifyContent: "center", alignItems: "center", position: "relative", width: "100%" },
  graphicCircle1: { width: 220, height: 220, borderRadius: 110, backgroundColor: "#d1fae5", justifyContent: "center", alignItems: "center" },
  graphicCircle2: { position: "absolute", bottom: "15%", right: "20%", width: 75, height: 75, borderRadius: 37.5, backgroundColor: "#ffffff", justifyContent: "center", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },

  actionContainer: { paddingHorizontal: 24, paddingBottom: 40, paddingTop: 20, backgroundColor: "#ffffff" },
  primaryButton: { backgroundColor: "#10b981", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginBottom: 16, shadowColor: "#10b981", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  primaryButtonText: { color: "#ffffff", fontSize: 18, fontWeight: "700" },
  secondaryButton: { backgroundColor: "#ffffff", paddingVertical: 16, borderRadius: 12, alignItems: "center", borderWidth: 2, borderColor: "#10b981" },
  secondaryButtonText: { color: "#10b981", fontSize: 18, fontWeight: "700" },

  // Form Styles
  formSafeArea: { flex: 1, backgroundColor: "#ffffff" },
  formHeader: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 10 },
  backButton: { width: 40, height: 40, justifyContent: "center" },
  formContainer: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  formTitleContainer: { marginBottom: 32 },
  title: { fontSize: 32, fontWeight: "800", color: "#111827", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#6b7280" },
  errorText: { color: "#ef4444", marginBottom: 16 },
  googleButton: { flexDirection: "row", backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 12, padding: 14, alignItems: "center", justifyContent: "center", marginBottom: 20 },
  googleButtonText: { fontSize: 16, fontWeight: "600", color: "#374151" },
  divider: { flexDirection: "row", alignItems: "center", marginBottom: 24, gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#e5e7eb" },
  dividerText: { color: "#9ca3af", fontSize: 14, fontWeight: "500" },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 8 },
  input: { backgroundColor: "#f9fafb", borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 12, padding: 14, fontSize: 16, color: "#111827" },
  primaryButtonForm: { backgroundColor: "#10b981", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginTop: 8 },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 32 },
  footerText: { color: "#6b7280", fontSize: 15 },
  footerLink: { color: "#10b981", fontWeight: "700", fontSize: 15 },
})

