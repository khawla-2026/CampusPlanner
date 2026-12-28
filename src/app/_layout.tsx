import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { TasksProvider } from '@/context/TasksContext';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <TasksProvider>
        <AnimatedSplashOverlay />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="task/[id]"
            options={{ title: 'Détails de la tâche' }}
            />
            <Stack.Screen
  name="edit/[id]"
  options={{ title: 'Modifier la tâche' }}
/>
        </Stack>
      </TasksProvider>
    </ThemeProvider>
  );
}