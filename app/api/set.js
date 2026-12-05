"use server"
import sql from "./db";

export async function createGroup(name, personName, phoneNumber) {
    try{
    const [person_id ,group_id]=await Promise.all([sql`
        INSERT INTO people (number)
            VALUES (${phoneNumber})
            ON conflict (number) 
            do update set number = EXCLUDED.number
            returning id
        `,
        sql`
        insert into textgroups (name)
        values (${name})
        returning id
        `
    ])
    console.log(person_id, group_id)
    const url = await sql`
        insert into groups (person_id, name, group_id)
        values (${person_id[0].id}, ${personName}, ${group_id[0].id})
        returning invite
    `
    return url
} catch(error){
    console.log(error)
}
}

export async function addUser(group_id){
    const invite = await sql`   
    insert into groups (group_id)
    values (${group_id})
    returning invite
    `
    return invite
}

export async function createMembership(personName, phoneNumber, invite_id) {
    const [person_id]=await sql`
        INSERT INTO people (number)
            VALUES (${phoneNumber})
            ON conflict (number) 
            do update set number = EXCLUDED.number
            returning id
            `
        console.log(person_id)
        await sql`
        update groups
        set person_id=${person_id.id}, name=${personName}
        where invite = ${invite_id}
    `
    
}