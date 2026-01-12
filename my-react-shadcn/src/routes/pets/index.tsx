import { createFileRoute, useNavigate} from '@tanstack/react-router'

import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/pets/')({
    component: RouteComponent,
})

type Pet = {
    id: number,
    chip: string,
    color: string,
    type: string,
    name: string
}

const getPets = ()=>{
    return axios.get<Pet[]>("http://172.22.1.219/api/v1/pets",
        {
            headers:{
                identifier: "deak.zsombor"
            }
        })    
}


// Hozz létre 4 adatsort (objektumokat), amiben ki van generálva egy 3 jegyű szám + két véletlen betű, mint azonosító! + Név, Szülidő, Éves ösztöndíj!

function RouteComponent() {
    const navigate = useNavigate();
    const {data, isLoading} = useQuery({
        queryKey: ["pets"],
        queryFn: ()=>getPets()
    });

    console.log(data);

    if(isLoading)
    {
        return <div>Betöltés .... </div>
    }
    return (        
        <>
            <Button onClick={()=>{
                navigate({
                    to: "/pets/create"
                })
            }}>Létrehozás</Button>

            {
                data?.data.map((item)=>(
                    <div>
                        <div>Név: {item.name}</div>
                        <div>Típus: {item.type}</div>
                        <div>Szín: {item.color}</div>
                        <div>Csip: {item.chip}</div>
                    </div>
                ))
            }
        </>

    );
}
