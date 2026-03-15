import { useState, useEffect } from "react"
import { View, Text, Image, StyleSheet, FlatList } from "react-native";

import api from "../../services/api"

import AllGames from "../AllGames";


export default function Games(){
    const [games, setGames] = useState([]);

    useEffect(()=> {
        async function loadGames(){
            const response = await api.get('api/games?page_size=5&key=d22198479fd144bcb2462c4d8e011db2')
            setGames(response.data.results);
        }

        loadGames();
    }, [])

    return(
        <View style={styles.container}>
            <Text style={styles.titleSection}>Trending Games</Text>
            <FlatList
                data={games}
                keyExtractor={ item => String(item.id)}
                renderItem={({item}) => <AllGames data={item} />}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        marginTop: 4,
        flex: 1
    },
    titleSection:{
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
    }
})