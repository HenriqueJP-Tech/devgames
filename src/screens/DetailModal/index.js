import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function DetailModal(){
    return(
        <View style={styles.container}>
            <Text>DETAIL MODAL</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})