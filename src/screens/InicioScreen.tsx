import React from 'react';
import { Image, StatusBar, Text, View } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { useNavigation } from '@react-navigation/native';
import { BodyComponent } from '../components/BodyComponent';
import { stylesGlobal } from '../themes/appThemes';
import { ButtonComponent } from '../components/ButtonComponent';



export const InicioScreen = () => {
    const navigation = useNavigation<any>();
    return (
        <View >
            <View style={stylesGlobal.logoContainer}>
                <Image source={require('../image/moviles.jpg')}
                    style={stylesGlobal.logo}
                    resizeMode="stretch" />
            </View>

            <StatusBar />
            <TitleComponent title='Bienvenidos!' />
            <BodyComponent>
                <Text style={stylesGlobal.titleWelcome} >Aplicaciones Moviles</Text>
                <ButtonComponent buttonText='Acceder'
                    onPress={() => navigation.navigate('Formulario')}
                />
            </BodyComponent>
        </View>
    )
}