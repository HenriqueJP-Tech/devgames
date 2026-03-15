import { Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native"

export default function Category(){
    const categories = [
            "All games",
            "Arcade",
            "Action",
            "Sports",
            "Competitive"
    ];

    return(       
        <ScrollView
            style={styles.container}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.content}
        >

        {categories.map((category, index) => (
            <TouchableOpacity key={index} style={styles.btnCategory}>
                <Text style={styles.textCategory}>{category}</Text>
            </TouchableOpacity>
        ))}

        </ScrollView>
    )               
}

const styles = StyleSheet.create({
    container:{
        marginTop:20,
        maxHeight:50
    },
    content:{
        alignItems:'center'
    },
    btnCategory:{
        backgroundColor:'#64748B',
        height:34,
        marginRight:14,
        borderRadius:8,
        justifyContent:'center'
    },
    textCategory:{
        color:'#FFFFFF',
        paddingHorizontal:12,
        fontSize:14
    }
})