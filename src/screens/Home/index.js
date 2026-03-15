import { View, Text, StyleSheet} from "react-native";
import Header from "../../components/Header";
import Search from "../../components/Search";
import Category from "../../components/Category";
import Games from "../../components/Games";

export default function Home(){
    return(
        <View style={styles.container}>
            <Header />
            <Search />
            <Category />
            <Games />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        paddingTop: 80,
        backgroundColor:'#0F172A',
        paddingLeft: 30,
        paddingRight: 30
    },
})