import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase';


export default function Login() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [mode, setMode] = useState('signin') 
const [error, setError] = useState('')
const navigate = useNavigate()


const handleSubmit = async (e) => {
e.preventDefault()
setError('')
try {
if (mode === 'signup') {
await createUserWithEmailAndPassword(auth, email, password)
} else {
await signInWithEmailAndPassword(auth, email, password)
}
navigate('/tasks')
} catch (err) {
setError(err.message)
}
}


return (
<div className="min-h-screen grid place-items-center bg-gradient-to-br from-sky-700 via-blue-100 to-indigo-500">
<div className="w-full max-w-md p-8 bg-white rounded-2xl shadow">

<h1 className="text-2xl font-bold mb-6 text-center">{mode === 'signup' ? 'Create account' : 'Welcome back'}</h1>


<form onSubmit={handleSubmit} className="space-y-4">
<input
type="email"
className="w-full border rounded-xl p-3 focus:outline-none focus:ring"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
/>
<input
type="password"
className="w-full border rounded-xl p-3 focus:outline-none focus:ring"
placeholder="Password (min 6 chars)"
value={password}
onChange={(e) => setPassword(e.target.value)}
required
minLength={6}
/>
{error && <p className="text-red-600 text-sm">{error}</p>}


<button type="submit" className="w-full rounded-xl p-3 font-medium bg-black text-white">
{mode === 'signup' ? 'Sign Up' : 'Log In'}
</button>
</form>


<p className="mt-4 text-center text-sm">
{mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
<button className="underline" onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}>
{mode === 'signup' ? 'Sign in' : 'Create one'}
</button>
</p>
</div>
</div>
)
}