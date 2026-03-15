import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Categorys from "../screens/Categorys";
import Detail from "../screens/Detail";
import DetailModal from "../screens/DetailModal";
import Favorites from "../screens/Favorites";
import Search from "../screens/Search";
import SearchEmpty from "../screens/SearchEmpty";


const Stack = createNativeStackNavigator()

export default function RootStack(){
        return(
            <Stack.Navigator screenOptions={{
                headerShown: false
            }}>
                <Stack.Screen
                    name="Home"
                    component={Home}
                />
                <Stack.Screen
                    name="Categorys"
                    component={Categorys}
                />
                <Stack.Screen
                    name="Detail"
                    component={Detail}
                />
                <Stack.Screen
                    name="DetailModal"
                    component={DetailModal}
                />
                <Stack.Screen
                    name="Favorites"
                    component={Favorites}
                />
                <Stack.Screen
                    name="Search"
                    component={Search}
                />
                <Stack.Screen
                    name="SearchEmpty"
                    component={SearchEmpty}
                />
            </Stack.Navigator>  
        )
}