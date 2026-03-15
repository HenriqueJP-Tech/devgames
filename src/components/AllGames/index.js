import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useNavigation } from "@react-navigation/native";

export default function AllGames({ data }){
    const navigation = useNavigation();

    function handleGameDetails(){
        navigation.navigate("DetailModal", {game: data})
    }

    return(
        <TouchableOpacity style={styles.card} onPress={handleGameDetails}>            
            <Image 
                source={{ uri: data?.background_image}}
                style={styles.backgroundImg}
            />
            <View style={styles.info}>
                <Text style={styles.text}>{data?.name}</Text>
                <View style={styles.rating}>
                    <AntDesign name="star" size={20} color="#FABB1E" />
                    <Text style={styles.rating}>{data?.rating} / 5</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card:{
        marginTop: 15,
        marginBottom: 10
    },
    backgroundImg:{
        height: 169,
        width: '100%',
        zIndex: 2,
        opacity: 0.4, 
        borderRadius: 8
    },
    info:{
        position: 'absolute',
        height: 20,
        zIndex: 9,
        bottom: 24,
        left: 12,
    },
    rating:{
        flexDirection: 'row',
        gap: 6,
        alignItems: 'center',
        color: '#F2F6FC'
    },
    text:{  
        fontSize: 14, 
        fontWeight: 'bold',
        color: '#FFF',
        zIndex: 9,
        height: -35
    }

})