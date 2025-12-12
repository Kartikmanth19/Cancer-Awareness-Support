import React from 'react'


export default function Banner() {
const bannerUrl = 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=60'


return (
<section className="relative rounded-3xl overflow-hidden shadow-lg">
<div className="h-56 md:h-72 lg:h-96 relative">
<img src={bannerUrl} alt="Cancer awareness banner" className="w-full h-full object-cover brightness-90" />
<div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60" />


<div className="absolute inset-0 flex items-center">
<div className="max-w-4xl mx-auto px-6 text-center md:text-left">
<h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white drop-shadow-md">You are not alone</h2>
<p className="mt-3 text-white/90 text-base md:text-lg max-w-2xl">Raising awareness, sharing resources, and building a supportive community for everyone affected by cancer.</p>


<div className="mt-6">
<a href="#contact" className="inline-block bg-pink-600 text-white px-5 py-3 rounded-xl font-semibold shadow hover:bg-pink-700">Get in touch</a>
</div>
</div>
</div>
</div>
</section>
)
}