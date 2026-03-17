import React, { useEffect, useState } from 'react'
// import Lottie from "react-lottie"
// import { animationDefaultOptions, getColor } from "../../../../../../lib/utils"
// import { HOST } from "../../../../../utils/constants.js"

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "../../../../../../components/ui/tooltip"
import { Input } from "../../../../../../components/ui/input"
import { Button } from "../../../../../../components/ui/button"
// import { ScrollArea } from "../../../../../../components/ui/scroll-area"
import { FaPlus } from "react-icons/fa"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "../../../../../../components/ui/dialog"
import { apiClient } from '../../../../../../lib/api-client'
import { CREATE_CHANNEL_ROUTE, GET_ALL_CONTACTS_ROUITES, HOST, SEARCH_CONTACTS_ROUTES } from '../../../../../../utils/constants'
// import { Avatar, AvatarImage } from '../../../../../../components/ui/avatar'
import { useAppStore } from '../../../../../../store'
import MultipleSelector from '../../../../../../components/ui/multiSelect'

const CreateChannel = () => {
    const {setSelectedChatType,setSelectedChatData, addChannel,setSearchedContacts} =useAppStore()
    const [newChannelModal, setNewChannelModal] = useState(false)

    const [allContacts, setAllContacts] = useState([])
    const [selectedContacts, setSelectedContacts] = useState([])
    const [channelName, setChannelName] = useState("")


    useEffect(()=>{
        const getData = async()=>{
            const response = await apiClient.get(GET_ALL_CONTACTS_ROUITES,{withCredentials:true})

            setAllContacts(response.data.contacts)

        }
        getData()
    },[])

    const createChannel = async()=>{
           try {
            console.log("createChannel button is pressed")
        //    console.log("channelName.lenght",channelName.length)
        //    console.log("selectedContacts.lenght",selectedContacts.length)

            if(channelName.length > 0 && selectedContacts.length > 0){
             const response = await apiClient.post(CREATE_CHANNEL_ROUTE,{
                name:channelName,
                members:selectedContacts.map((contact)=>contact.value),
             },
             {withCredentials:true}
            )
        
            if(response.status ===201){ 
                setChannelName("")
                setSelectedContacts([])
                setNewChannelModal(false)
                addChannel(response.data.channel)
            }
        }
           } catch (error) {
            console.log(error)
            
           }
    }

    return (
        <>
            <Tooltip>
                <TooltipTrigger>
                    <FaPlus
                        className='text-neutral-400 font-light text-opacity-90 text-start
                                 hover:text-neutral-100 cursor-pointer transition-all duration-300'
                        onClick={() => setNewChannelModal(true)}
                    />
                </TooltipTrigger>
                <TooltipContent className="bg-[#1c1b1e] border-none md-2  p-3 text-white">
                    Create New Channel
                </TooltipContent>
            </Tooltip>

            <Dialog open={newChannelModal} onOpenChange={setNewChannelModal}>

                <DialogContent aria-describedby={undefined} className="bg-[#181920] border-none  text-white w-[400px] h-[400px] flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="text-center"> Please fill up the details for new channel.</DialogTitle>
                        {/* <DialogDescription></DialogDescription> */}
                    </DialogHeader>

                    <div>
                        <Input placeholder="Channel Name" className="rounded-lg p-6 bg-[#2c2e3b] border-none"
                            onChange={(e) => setChannelName(e.target.value)}
                            value={channelName} />
                    </div>
                    <div>
                         <MultipleSelector
                         className="rounded-lg bg-[#2c2e3b] border-none py-2 text-white"
                         defaultOptions = {allContacts}
                         placeholder="Search Contacts"
                         value={selectedContacts}
                         onChange={setSelectedContacts}
                         emptyIndicator={
                            <p className='text-center text-lg leading-10 text-gray-600'>
                                No results found.
                            </p>
                         }
                         />
                    </div>
                    <div>
                        <Button className="w-full bg-purple-700 hover:bg-purple-900 transition-all duration-300"
                        onClick={createChannel}>
                            Create Channel</Button>
                    </div>
                 
                </DialogContent>
            </Dialog>
        </>
    )
}

export default CreateChannel