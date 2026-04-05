import { View, Text, Image } from "react-native";
import style from "./style";

export default function Home(){
    return(
        <View style={style.container}>
            <Text style={style.title}>Pandora:</Text>
            <Text style={style.subtitle}>Um guia resumido</Text>
            <Image
                style={style.header}
                source={require("../../../assets/home_header.jpeg")}
            />
        </View>
    )
}