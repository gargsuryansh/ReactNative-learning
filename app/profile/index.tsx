import {View, Text} from 'react-native';

const profile = () => {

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
         }}>Profile Page</Text>
        </View>
    );

}

export default profile;