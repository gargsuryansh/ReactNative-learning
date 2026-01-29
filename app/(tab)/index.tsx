import {View, Text} from 'react-native';

const Tab = () => {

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
         }}>Tab Page</Text>
        </View>
    );

}

export default Tab;