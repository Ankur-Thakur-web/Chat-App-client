import { createContext ,useContext,useEffect,useRef} from "react";
import {useAppStore} from "../store"
import {io} from "socket.io-client"
import {HOST} from "../utils/constants.js"

const SocketContext = createContext(null)

export const useSocket  =()=>{
    return useContext(SocketContext)
}

export const SocketProvider =({children})=>{
    const socket =useRef()
    const {userInfo} =useAppStore()
  
    useEffect(()=>{
        if(userInfo){
            socket.current =io(HOST,{
                withCredentials:true,
                auth:{userId:userInfo.id}
            })
 
            socket.current.on("connect",()=>{
                console.log("Connected to socket server")
            })

            const handleRecieveMessage =(message)=>{
                const {selectedChatData ,selectedChatType,addMessage,addContactsInDMContacts} = useAppStore.getState()

                if(selectedChatType !== undefined &&
                    selectedChatData &&
                    (selectedChatData._id === message.sender._id ||
                         selectedChatData._id === message.recipient._id))
                         {
                            console.log("message rvc",message)
                            addMessage(message)
                    }
                    addContactsInDMContacts(message)

            }
            const handleRecievChannelMessage =(message)=>{
                const {selectedChatData ,selectedChatType,addMessage,addChannelInChannelLsit} = useAppStore.getState()
                if(
                    selectedChatType !== undefined &&
                    selectedChatData._id ===message.channelId
                ){
                    addMessage(message)
                }
                addChannelInChannelLsit(message)
    
            }
            socket.current.on("recieveMessage",handleRecieveMessage)    
            socket.current.on("recieve-channel-message",handleRecievChannelMessage)
            return ()=>{
                socket.current.disconnect()
            }
        }

     
    },[userInfo])

    return (
        <SocketContext.Provider value = {socket.current}>
            {children}
        </SocketContext.Provider>
    )
}