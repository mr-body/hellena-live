import { useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
} from "react-native";
import { WebView } from "react-native-webview";
import { useHeader } from "@/context/HeaderContext";

const HOME_URL = "https://macrofagoslive.vercel.app";

export default function TabTwoScreen() {
  const { setHeader } = useHeader();
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pageTitle, setPageTitle] = useState("Carregando...");

  const handleMessage = (event: any) => {
    setPageTitle(event.nativeEvent.data);
  };

  const updateHeader = (title: string) => {
    setHeader({
      left: (
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          {/* Botão Voltar só aparece se não estiver na home */}
          {canGoBack && (
            <TouchableOpacity onPress={() => webViewRef.current?.goBack()}>
              <Text style={{ fontSize: 16 }}>⬅️</Text>
            </TouchableOpacity>
          )}
          <Text>{title}</Text>
        </View>
      ),
      right: (
        <View style={{ flexDirection: "row", gap: 10 }}>
          {/* Botão Atualizar */}
          <TouchableOpacity onPress={() => webViewRef.current?.reload()}>
            <Text style={{ fontSize: 16 }}>🔄</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => alert("Opções")}>
            <Text style={{ fontSize: 16 }}>⚙️</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    webViewRef.current?.reload();
    setTimeout(() => setRefreshing(false), 1000); // evita travar refresh
  };

  return (
    <View style={{ flex: 1 }}>
      {loading && (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.1)",
            zIndex: 1,
          }}
        >
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}

      {/* ScrollView para habilitar pull-to-refresh */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#3B82F6"]}
            tintColor="#3B82F6"
            title="Atualizando página..."
            titleColor="#6B7280"
          />
        }
      >
        <WebView
          ref={webViewRef}
          source={{ uri: HOME_URL }}
          style={{ flex: 1 }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          geolocationEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback={true}
          injectedJavaScript={`
            (function() {
              const title = document.title;
              window.ReactNativeWebView.postMessage(title);
            })();
          `}
          onMessage={handleMessage}
          onLoadStart={() => {
            setLoading(true);
            updateHeader("Carregando...");
          }}
          onLoadEnd={() => {
            setLoading(false);
            updateHeader(pageTitle);
          }}
          onNavigationStateChange={(navState) => {
            setCanGoBack(navState.url !== HOME_URL);
          }}
        />
      </ScrollView>
    </View>
  );
}
