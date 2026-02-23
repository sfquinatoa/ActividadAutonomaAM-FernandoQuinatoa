import { StyleSheet } from "react-native";

export const stylesGlobal = StyleSheet.create({
    title: {
        color: "white",
        fontSize: 25,
        textAlign: 'center',
        fontWeight: 'bold',
        paddingHorizontal: 50,
        paddingTop: 50
    },
    containerBody: {
        backgroundColor: 'white',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 30,
        paddingTop: 40
    },
    input: {
        backgroundColor: '#BAC2D1',
        paddingHorizontal: 20,
        borderRadius: 8,
        marginVertical: 7

    },
    containerImput: {
        marginVertical: 15
    },
    titleWelcome: {
        fontSize: 17,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    button: {
        backgroundColor: '#253169',
        paddingVertical: 15,
        borderRadius: 10
    },
    buttonTex: {
        textAlign: 'center',
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold'
    },

    logoContainer: {
    alignItems: 'center',       
    justifyContent: 'center',   
    width: '100%',
    marginTop: 50,              
    marginBottom: 30,
    },

    logo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: 'white',
}

})