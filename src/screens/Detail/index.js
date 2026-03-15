import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Detail(){
    return(
        <View style={styles.container}>
            <Text>DETAIL</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})