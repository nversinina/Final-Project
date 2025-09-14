import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { useState } from "react";
import { UserDetailContext } from './../context/UserDetailContext';

export default function RootLayout() {

  useFonts({
    'roboto-regular':require('./../assets/fonts/Roboto-Regular.ttf'),
    'roboto-bold':require('./../assets/fonts/Roboto-Bold.ttf')
  })

  const [userDetail, setUserDetail] = useState();

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <Stack screenOptions={{
        headerShown: false
      }}>

      </Stack>
    </UserDetailContext.Provider>
  )
}
