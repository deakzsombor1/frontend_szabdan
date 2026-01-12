import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form'
import z from 'zod'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'



export const Route = createFileRoute('/pets/create')({
  component: RouteComponent,
})
const formSchema = z.object({
  name: z.string().nonempty(),
  type: z.string().nonempty(),
  chip: z.string().nonempty(),
  color: z.string().nonempty(),
})


const postPets = (data: z.infer<typeof formSchema>) => {
  return axios.post("http://172.22.1.219/api/v1/pets", data, {
    headers: {
      identifier: "deak.zsombor"
    }
  })
}

function RouteComponent() {
  const navigate = useNavigate()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      chip: "",
      color: "",
      name: "",
      type: ""
    },
  })

  const {mutate: postPet, isPending } = useMutation({
    mutationFn: (data: z.infer<typeof formSchema>) => postPets(data),
     onSuccess() {
       navigate({
        to: "/pets"
       })
     },
  })


  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    postPet(values)
  }

  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Név</FormLabel>
              <FormControl>
                <Input placeholder="Add meg a nevét" {...field} />
              </FormControl>
              <FormDescription>
                Kisállat neve
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Típus</FormLabel>
              <FormControl>
                <Input placeholder="Add meg a típusát" {...field} />
              </FormControl>
              <FormDescription>
                Kisállat típusa
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Szín</FormLabel>
              <FormControl>
                <Input placeholder="Add meg a színét" type='color' {...field} />
              </FormControl>
              <FormDescription>
                Kisállat színe
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="chip"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Chip</FormLabel>
              <FormControl>
                <Input placeholder="Add meg a chip számát" {...field} />
              </FormControl>
              <FormDescription>
                Kisállat chip száma
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Beküldés</Button>
      </form>
    </Form>
  )
}
