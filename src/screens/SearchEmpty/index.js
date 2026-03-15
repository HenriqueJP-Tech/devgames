import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function SearchEmpty(){
    return(
        <View style={styles.container}>
            <Text>PESQUISA NÃO ENCONTRADA</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})