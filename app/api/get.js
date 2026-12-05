
import sql from "./db";
export async function getGroups() {
    const groups = await sql`
    select *
    from textgroups
     `
    return groups
}

export async function getGroup(id) {
    const [group, valid] = await Promise.all([sql`
    select name, number, group_id
    from groups g join people p on g.person_id = p.id
    where g.group_id = (
        select group_id
        from groups
        where invite = ${id}    
    )
    `,
        sql`
        select 1
        from groups 
        where invite = ${id} and name is null
        `
        ])
    if(valid.length>0){
        return "Need Name"
    }
    console.log(group)
    return group
} 