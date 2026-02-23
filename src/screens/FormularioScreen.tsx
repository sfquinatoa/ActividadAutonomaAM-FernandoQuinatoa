import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { stylesGlobal } from '../themes/appThemes';
import { TitleComponent } from '../components/TitleComponent';
import { BodyComponent } from '../components/BodyComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { InputComponent } from '../components/ImputComponent';

interface Formlario {
    num1: string;
    num2: string;
}
export const FormularioScreen = () => {
    const [valores, setValores] = React.useState({
        num1: '',
        num2: '',
    });
    const [resultado, setResultado] = React.useState<string>('');
    const handleChangeValue = (name: string, value: string): void => {
        console.log(name, " ", value, "  ");
        setValores({
            ...valores,    
            [name]: value  
        });
    }
    const handleCalcularConsola = () => {
        const n1 = parseFloat(valores.num1);
        const n2 = parseFloat(valores.num2);

        if (n1 === 0 && n2 === 0) {
            setResultado("RESULTADO: INDETERMINACIÓN");
        } else if (n2 === 0) {
            setResultado("RESULTADO: NO EXISTE DIVISIÓN PARA CERO");
        } else {
            const res = n1 / n2;
            setResultado(`RESULTADO DE LA DIVISIÓN: ${res}`);
        }
    }
    return (
        <View >
            <TitleComponent title='Formulario' />
            <BodyComponent>
                <Text style={stylesGlobal.titleWelcome} >Realiza una división </Text>
                <Text>Ingresa aqui los números:</Text>
                <View>
                    <InputComponent placeholder='numero 1' keyboardType='numeric' name="num1"
                        handleChangeValue={handleChangeValue} />
                    <InputComponent placeholder='numero 2' keyboardType='numeric' name="num2"
                        handleChangeValue={handleChangeValue} />
                </View>
                <ButtonComponent buttonText='Calcular' onPress={handleCalcularConsola}
                />
                <Text style={{ marginTop: 20, fontWeight: 'bold' }}>
                    {resultado}
                </Text>
            </BodyComponent>
        </View>
    )
}