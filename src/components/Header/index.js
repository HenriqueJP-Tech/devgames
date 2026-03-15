import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import Feather from '@expo/vector-icons/Feather';

export default function Header(){
    return(
        <View style={styles.header}>
            <Text style={styles.logo}>DevGames</Text>
                <TouchableOpacity style={styles.btnFavorites}>
                    <Feather 
                        name="heart"
                        size={18}
                        color='#FFFFFF'
                    />
                </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    header:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    logo:{
        color: '#FFFFFF', 
        fontSize: 36
    },
    btnFavorites:{
        backgroundColor: '#1F2430', 
        padding: 14,
        borderRadius: 50
    }
})