import { Text, TouchableOpacity, View } from 'react-native'
import '../global.css'

import Header from '../components/Header'
import TabBar from '../components/TabBar'


export default function TelaAvisos(){
    return(
        <View className='flex justify-between h-full items-center gap-10'>
            <Header/>
            <View className='flex-1 items-start'>
                <BotaoNovoAviso/>
            </View>
            <TabBar/>
        </View>
    )
}


import AntDesign from '@expo/vector-icons/AntDesign';
import { Link } from 'expo-router'


function BotaoNovoAviso(){
    return(
        <Link href={"/TelaCriarAviso"} asChild>
            <TouchableOpacity className='flex flex-row gap-4 rounded-md bg-[#96BD3A] items-center justify-center px-8 py-4'>
                <AntDesign name="plus-circle" size={24} color="white"/>
                <Text className='color-white font-kumbhBold '>Novo Aviso!</Text>
            </TouchableOpacity>
        </Link>
    )
}