import {useEffect} from 'react';
import {db} from './firebase'
import { collection, getDocs } from 'firebase/firestore';

export default function TestFirebase() {
    useEffect(()=>{
        async function testConnection() {
            try {
                const querySnapshot = await getDocs(collection(db,'notes'));
                querySnapshot.forEach((doc)=>{
                    console.log(doc.id,'=>',doc.data())
                })
            }catch (err){
                console.error("連線錯誤：", err)
            }
        }
        testConnection()
    }, [])
    return <h1>正在測試Firebase連線...</h1>
}