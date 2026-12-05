"use server"
import { getGroup } from "@/app/api/get"

import Group from "./group";
import { Suspense } from "react";
import NewMember from "./newMember";
export default async function Page({ params }) {
    const { id } = await params;
    const group = await getGroup(id)
    console.log(group)
    console.log(id)

    if(group=="Need Name"){
    return <NewMember invite_id={id}/>
    }
   
    
    return <Group group={group}/>
            
            
}