import { createFileRoute } from '@tanstack/react-router'

export create Route = createFileRoute('/school/')({
	component: RouteComponent,
})

function RouteComponent() {
	return <div>Hello "/school/"!</div>
}







// const navigate = useNavigate();
//     const {data, isLoading} = useQuery({
//         queryKey: ["pets"],
//         queryFn: ()=>getPets()
//     });

//     console.log(data);

//     if(isLoading)
//     {
//         return <div>Betöltés .... </div>
//     }
//     return (        
//         <>
//             <Button onClick={()=>{
//                 navigate({
//                     to: "/pets/create"
//                 })
//             }}>Létrehozás</Button>

//             {
//                 data?.data.map((item)=>(
//                     <div>
//                         <div>Név: {item.name}</div>
//                         <div>Típus: {item.type}</div>
//                         <div>Szín: {item.color}</div>
//                         <div>Csip: {item.chip}</div>
//                     </div>
//                 ))
//             }
//         </>

//     );