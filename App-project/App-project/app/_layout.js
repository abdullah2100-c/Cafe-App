// app/_layout.js
// Root layout: Expo Router needs this file to wrap all screens
import { Stack } from 'expo-router';

export default function RootLayout() {
  // Stack shows one screen at a time, like pages in a book
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Campus Bites Cafe' }}
      />
    </Stack>
  );
}
