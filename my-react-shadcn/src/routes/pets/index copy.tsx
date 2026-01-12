import React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute('/pets/index copy')({
    component: RouteComponent,
})

const random = (a:number,b:number)=>{
    return Math.floor(Math.random()*(b-a+1)+a);
}

const kodgeneralas =()=>{
    return random(100,999) + String.fromCharCode(random(97,122)) + String.fromCharCode(random(97,122));
}

const adatok = [
    {
        id: kodgeneralas(),
        nev: "Nagy János",
        szido: "1978.03.12",
        fiz: random(100,500)*1000
    },    
    {
        id: kodgeneralas(),
        nev: "Kis Pista",
        szido: "1990.05.22",
        fiz: random(100,500)*1000
    },
    {
        id: kodgeneralas(),
        nev: "Cinc Éva",
        szido: "1991.05.11",
        fiz: random(100,500)*1000
    },
    {
        id: kodgeneralas(),
        nev: "Est Hajnalka",
        szido: "1980.10.12",
        fiz: random(100,500)*1000
    },
];

// Hozz létre 4 adatsort (objektumokat), amiben ki van generálva egy 3 jegyű szám + két véletlen betű, mint azonosító! + Név, Szülidő, Éves ösztöndíj!

function RouteComponent() {
    const [t, setT] = React.useState(adatok)
    const [editingId, setEditingId] = React.useState<string | null>(null)
    const [form, setForm] = React.useState({ nev: '', szido: '', fiz: 0 })

    const isDuplicate = React.useMemo(() => {
        const name = form.nev.trim().toLowerCase()
        if (!name) return false
        // If creating (editingId === ''), any existing with same name is duplicate
        if (editingId === '') {
            return t.some((x) => x.nev.trim().toLowerCase() === name)
        }
        // If editing, ignore the current item when checking
        return t.some((x) => x.nev.trim().toLowerCase() === name && x.id !== editingId)
    }, [form.nev, t, editingId])

    const openCreateForm = () => {
        setForm({ nev: '', szido: '', fiz: random(100, 500) * 1000 })
        setEditingId('')
    }

    const openEditForm = (id: string) => {
        const item = t.find((x) => x.id === id)
        if (!item) return
        setForm({ nev: item.nev, szido: item.szido, fiz: item.fiz })
        setEditingId(id)
    }

    const saveForm = () => {
        if (editingId === '') {
            // create
            const uj = { id: kodgeneralas(), nev: form.nev || 'Új Név', szido: form.szido || '2000.01.01', fiz: Number(form.fiz) || 0 }
            setT((prev) => [uj, ...prev])
        } else if (editingId) {
            // update
            setT((prev) => prev.map((x) => (x.id === editingId ? { ...x, nev: form.nev, szido: form.szido, fiz: Number(form.fiz) } : x)))
        }
        setEditingId(null)
    }

    const cancelForm = () => {
        setEditingId(null)
    }

    const handleDelete = (id: string) => {
        if (confirm('Biztos törlöd a sor?')) {
            setT((prev) => prev.filter((x) => x.id !== id))
        }
    }

    return (
        <div>
            <div className="mb-4 flex flex-col gap-2">
                <div>
                    <Button onClick={openCreateForm}>Létrehozás</Button>
                </div>

                {editingId !== null ? (
                    <div className="p-4 bg-gray-800 rounded-md">
                        <div className="flex flex-col sm:flex-row sm:items-end gap-2">
                            <div className="flex flex-col">
                                <label className="text-sm text-gray-300">Név</label>
                                <input className="px-2 py-1 bg-gray-700 rounded-md border border-gray-600" value={form.nev} onChange={(e) => setForm((f) => ({ ...f, nev: e.target.value }))} />
                                {isDuplicate ? (
                                    <div className="text-red-400 text-sm mt-1">Ez a név már létezik.</div>
                                ) : null}
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm text-gray-300">Születési idő</label>
                                <input className="px-2 py-1 bg-gray-700 rounded-md border border-gray-600" value={form.szido} onChange={(e) => setForm((f) => ({ ...f, szido: e.target.value }))} />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm text-gray-300">Cafeteria (Ft)</label>
                                <input type="number" className="px-2 py-1 bg-gray-700 rounded-md border border-gray-600" value={String(form.fiz)} onChange={(e) => setForm((f) => ({ ...f, fiz: Number(e.target.value) }))} />
                            </div>
                            <div className="flex gap-2">
                                <Button onClick={saveForm} disabled={isDuplicate || form.nev.trim() === ''}>Mentés</Button>
                                <Button onClick={cancelForm}>Mégse</Button>
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            <Table>
                <TableCaption>A list of your recent invoices.</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Azonosító</TableHead>
                        <TableHead>Név</TableHead>
                        <TableHead>Születési idő</TableHead>
                        <TableHead className="text-right">Cafeteria</TableHead>
                        <TableHead>Funkciók</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {t.map((adat) => (
                        <TableRow key={adat.id}>
                            <TableCell className="font-medium">{adat.id}</TableCell>
                            <TableCell>{adat.nev}</TableCell>
                            <TableCell>{adat.szido}</TableCell>
                            <TableCell className="text-right">{adat.fiz.toLocaleString()} Ft</TableCell>
                            <TableCell>
                                <div className="flex gap-2">
                                    <Button onClick={() => openEditForm(adat.id)}>Szerkeszt</Button>
                                    <Button onClick={() => handleDelete(adat.id)}>Törlés</Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

        </div>
    )
}
