import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import Feather from '@expo/vector-icons/Feather';

export default function Search(){
    return(
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Looking for a game?"
                placeholderTextColor="#FFFFFF"
            />
            <TouchableOpacity>
                <Feather 
                    name="search" 
                    size={30} 
                    color="#FF455F" 
                />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
    },
    input:{
        borderRadius: 30,
        backgroundColor: '#1F2430', 
        width: '85%',
        height: 43,
        paddingLeft: 20
    }
})