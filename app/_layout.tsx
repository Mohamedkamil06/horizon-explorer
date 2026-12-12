import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import Head from 'expo-router/head';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Head>
        <title>Amina Studio | Mohamed Kamil – Technology & Projects</title>
        <meta
          name="description"
          content="Explore Amina Studio, the digital home of Mohamed Kamil. Discover technology projects, engineering innovation, web development and Horizon Explorer."
        />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.aminastudio.space/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Amina Studio" />
        <meta property="og:title" content="Amina Studio | Mohamed Kamil – Technology & Projects" />
        <meta
          property="og:description"
          content="Explore technology projects, engineering innovation, web development and Horizon Explorer by Mohamed Kamil."
        />
        <meta property="og:url" content="https://www.aminastudio.space/" />
        <meta property="og:locale" content="en_IN" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Amina Studio | Mohamed Kamil" />
        <meta
          name="twitter:description"
          content="Technology projects, engineering innovation, web development and Horizon Explorer."
        />
        <meta name="theme-color" content="#080B18" />
      </Head>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
