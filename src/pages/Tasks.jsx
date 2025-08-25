import { useEffect, useState } from 'react'
import { collection, addDoc, onSnapshot, query, where, updateDoc, doc, deleteDoc, serverTimestamp } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { db, auth } from '../firebase'
import { useAuth } from '../context/AuthContext'


export default function Tasks() {
const { user } = useAuth()
const [tasks, setTasks] = useState([])
const [text, setText] = useState('')


useEffect(() => {
if (!user) return
const q = query(collection(db, 'tasks'), where('userId', '==', user.uid))
const unsub = onSnapshot(q, (snap) => {
const items = []
snap.forEach((d) => items.push({ id: d.id, ...d.data() }))

items.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0))
setTasks(items)
})
return unsub
}, [user])
const addTask = async (e) => {
e.preventDefault()
if (!text.trim()) return
await addDoc(collection(db, 'tasks'), {
text: text.trim(),
completed: false,
userId: user.uid,
createdAt: serverTimestamp(),
})
setText('')
}


const toggle = async (t) => {
await updateDoc(doc(db, 'tasks', t.id), { completed: !t.completed })
}


const remove = async (t) => {
await deleteDoc(doc(db, 'tasks', t.id))
}


return (
<div className="min-h-screen bg-sky-200">
<header className="flex items-center justify-between max-w-3xl mx-auto p-4">
<h1 className="text-3xl font-bold">My Tasks</h1>
<div className="flex items-center gap-3">
<button className="rounded-xl text-sm bg-green-300 hover:bg-red-600 hover:scale-105 transition-all duration-300 cursor-pointer px-3 py-2 border " onClick={() => signOut(auth)}>Log out</button>
</div>
</header>


<main className="max-w-3xl mx-auto p-4">
<form onSubmit={addTask} className="flex gap-2 mb-4">
<input
className="flex-1 border rounded-xl p-3"
placeholder="Add a task…"
value={text}
onChange={(e) => setText(e.target.value)}
/>
<button className="rounded-xl px-4 py-2 bg-black text-white">Add</button>
</form>
<ul className="space-y-2">
{tasks.map((t) => (
<li key={t.id} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow">
<input type="checkbox" checked={t.completed} onChange={() => toggle(t)} />
<span className={t.completed ? 'line-through text-gray-500' : ''}>{t.text}</span>
<button className="ml-auto text-sm underline" onClick={() => remove(t)}>Delete</button>
</li>
))}
{tasks.length === 0 && <p className="text-gray-500">Create your first task!✨</p>}
</ul>
</main>
</div>
)
}