import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Categorys(){
    return(
        <View style={styles.container}>
            <Text>CATEGORIAS</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})