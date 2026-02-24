import React,{useState, UseEffect} from "react"
import {initializeApp} form "firebase/app"
import {getAuth,signInAnonymously,onAuthStateChanged} from "firebase/auth"
import {getFirestore, collection, addDoc, onSnapshot,updateDoc, deleteDoc, doc, query, orderBy} from 'firebase/firestore'





const configuracionFirebase = {
    apiKey: "AIzaSyCA0E3LHJyZ_Nbx_Psxls1yrWjsStzDkIM",
  authDomain: "abm-tareas.firebaseapp.com",
  projectId: "abm-tareas",
  storageBucket: "abm-tareas.firebasestorage.app",
  messagingSenderId: "410669862059",
  appId: "1:410669862059:web:fe53933fc05762c68c7bee",
  measurementId: "G-HR4F732QGG"

}

//arrancamos el servidor de la base de datos

const app = initializeApp (configuracionFirebase) //inicializo la app
const autenticacion = getAuth(app) //autentifico la app sin esto no se puede usar la base de datos
const baseDeDatos = getFirestore(app) //inicio la base de datos 


export default function App () {
    //definimos los estados de nuestra app

    const [usuarios, setUsuarios] = useState (null) // guardo los usuarios
    const [listaDeTareas, setListaDeTareas] = UseState ([])
    const [textoTarea, SetTextoTarea] = useState ("")
    const [estaCargando, setEstaCargando] = useState (true)
    const [IdTareaEnEdicion, setIdTareaEnEdicion] = useState (null)

useEffect(  ()==>{
    sifnInAnonymously (autenticacion)
    return onAuthStateChanged (autenticacion, (u)==>        
    setUsuario(u)
   if(!) setEstaCargando(false) //si el usuario es falso deja de cargar
)//aca escucho los cambio de la sesion
},[]) //es el segundo parametro y ejecutalo una sola vez si ya funciono lo anterior
useEffect (    ()==>{
    if(!usuario) return //si no hay usuario, no pedimos datos.
    //estas funciones vienen de la libreria que lo trae firestore
    const consulta = query (collection(baseDeDatos,"tareas"), orderBy("fechaCreacion","desc")) //es una consulta que hace en la base de datos en un proyecto real se llama db no base de datos, creamos una consulta que esta ordenada por fechas
    //escuchamos la base de datos con (onsnapeshot)
    const desuscribir = onSnapshot(consulta,(instantanea)=>{
        setListDeTareas(instantanea.doc.map((d)=>{id:d.id}, ...d.data()))})
        estaCargando(false)
        
        return ()=> desuscribir() //cierro la app, dejo de escuchar la base de datos. 
},[usuario])

}



