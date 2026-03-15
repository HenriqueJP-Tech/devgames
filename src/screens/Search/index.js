import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Search(){
    return(
        <View style={styles.container}>
            <Text>PESQUISA</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})