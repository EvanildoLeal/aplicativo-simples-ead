import axios from "axios";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Text, View } from "react-native";




export default function Home() {
    const [valueApi, setValueApi] = useState('')
    const [loading, setLoading] = useState(false)
    
    const resquestApi = async () => {
        setLoading(true)

        setTimeout(() => {
            axios.get('http://localhost:3000/teste').then((resp) => {
                setValueApi(resp.data)
            }).catch((err) => {
                if(err) {
                alert('Houve um erro interno')
                return
                }
            }).finally(() => {
                setLoading(false)
            })
        }, 3000);
    }

    useEffect(() => {
        resquestApi()
    },  [])

    return (
        <View>
            {
                loading ? <ActivityIndicator size={40}/> : <Text>{ valueApi}</Text>
            }
        </View>
    )
}