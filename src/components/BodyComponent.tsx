import React, { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { stylesGlobal } from '../themes/appThemes';



interface Props{
    children: ReactNode;
}

export const BodyComponent = ({children}:Props) => {
    const { height } = useWindowDimensions() ;
    return (
    <View style={{...stylesGlobal.containerBody,
    height: height*0.80
    
    }}>
        {children}
        </View>
    )
}
