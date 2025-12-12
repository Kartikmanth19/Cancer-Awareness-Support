import React, { useState } from 'react'


export default function ContactForm() {
const [form, setForm] = useState({ name: '', email: '', message: '' })
const [sent, setSent] = useState(false)


function handleChange(e) {
setForm({ ...form, [e.target.name]: e.target.value })
}


function handleSubmit(e) {
e.preventDefault()
setSent(true)
setTimeout(() => setSent(false), 4000)
setForm({ name: '', email: '', message: '' })
}


return (
<form onSubmit={handleSubmit} className="space-y-4">
<div>
<label className="block text-sm font-medium mb-1">Name</label>
<input
required
name="name"
value={form.name}
onChange={handleChange}
className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-pink-200 outline-none"
placeholder="Your name"
/>
</div>


<div>
<label className="block text-sm font-medium mb-1">Email</label>
<input
required
type="email"
name="email"
value={form.email}
onChange={handleChange}
className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-pink-200 outline-none"
placeholder="you@email.com"
/>
</div>


<div>
<label className="block text-sm font-medium mb-1">Message</label>
<textarea
required
name="message"
value={form.message}
onChange={handleChange}
rows={4}
className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-pink-200 outline-none"
placeholder="Write a short message..."
/>
</div>


<div className="flex items-center justify-between">
<button type="submit" className="px-5 py-2 rounded-lg bg-pink-600 text-white font-semibold shadow hover:bg-pink-700">Send Message</button>
{sent && <span className="text-sm text-green-600">Message sent (demo)</span>}
</div>
</form>
)
}