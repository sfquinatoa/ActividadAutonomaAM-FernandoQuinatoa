import { createStackNavigator } from '@react-navigation/stack';

import { InicioScreen } from '../screens/InicioScreen';
import { FormularioScreen } from '../screens/FormularioScreen';


const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
    <Stack.Navigator screenOptions={{
        cardStyle: {
        backgroundColor: "#253169"
        }
    }}>
        <Stack.Screen name="Bienvenido"
        options={{ headerShown: false }}
        component={InicioScreen} />

        <Stack.Screen name="Formulario"
        options={{ headerShown: false }}
        component={FormularioScreen} />


    </Stack.Navigator>
    );
}


