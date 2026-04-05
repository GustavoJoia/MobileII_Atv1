import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/pages/Home';
import Geologia from './src/pages/Home';
import Cultura from './src/pages/Home';
import Fauna from './src/pages/Home';
import Flora from './src/pages/Home';
import Humanos from './src/pages/Home';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Home'>
          <Stack.Screen name="Home" component={Home}
          options={{
            title: 'Início',
            headerShown: false
          }}
          />
          <Stack.Screen name="Geologia" component={Geologia}/>
          <Stack.Screen name="Cultura" component={Cultura}/>
          <Stack.Screen name="Fauna" component={Fauna}/>
          <Stack.Screen name="Flora" component={Flora}/>
          <Stack.Screen name="Humanos" component={Humanos}/>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});