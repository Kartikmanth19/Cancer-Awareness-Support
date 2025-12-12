import React from 'react'
import Banner from './components/Banner'
import ContactForm from './components/ContactForm'


export default function App() {
return (
<div className="min-h-screen bg-soft text-slate-800">
<header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
<h1 className="text-2xl font-extrabold">Cancer Awareness & Support</h1>
<nav className="text-sm opacity-90">
<a href="#about" className="mr-4 hover:underline">About</a>
<a href="#contact" className="hover:underline">Contact</a>
</nav>
</header>


<main className="max-w-6xl mx-auto px-6 pb-20">
<Banner />


<section id="about" className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
<article className="md:col-span-2 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow">
<h2 className="text-2xl font-semibold mb-3">About</h2>
<p className="leading-relaxed text-slate-700">
We aim to raise awareness, provide resources, and offer emotional support to people
affected by cancer. This simple site provides information and a way to reach out.
</p>


<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
<div className="p-4 rounded-lg border border-slate-100">
<h3 className="font-semibold">Resources</h3>
<p className="text-sm text-slate-600">Local support groups, reading material, and helplines.</p>
</div>
<div className="p-4 rounded-lg border border-slate-100">
<h3 className="font-semibold">Support</h3>
<p className="text-sm text-slate-600">Connect with volunteers and counselors for emotional support.</p>
</div>
</div>
</article>


<aside id="contact" className="bg-white/80 p-6 rounded-2xl shadow">
<h2 className="text-lg font-semibold mb-4">Contact Us</h2>
<ContactForm />
</aside>
</section>
</main>


<footer className="mt-20 py-6 border-t">
<div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-600">
© {new Date().getFullYear()} Cancer Awareness & Support — Built with Love❤️
</div>
</footer>
</div>
)
}