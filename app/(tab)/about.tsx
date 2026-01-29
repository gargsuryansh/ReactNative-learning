import {View, Text} from 'react-native';

const about = () => {

    return (
        <View style ={{
            flex:1,
            justifyContent:'center',
            alignItems:'center',
            backgroundColor:"grey",
        }}>
            <Text style={{
        fontSize:20,
         fontWeight:'700',
          marginTop:20
         }}>About page Page</Text>
        </View>
    );

}

export default about;