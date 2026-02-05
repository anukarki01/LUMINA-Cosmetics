"use client"
export default function Contact() {
    return (
        <div className="min-h-screen bg-background flex items-center py-24">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-24">
                    <div className="flex-1 space-y-12">
                        <div>
                            <h2 className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">Concierge</h2>
                            <h1 className="text-5xl font-serif text-primary">How can we <span className="italic">help?</span></h1>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Our Boutique</h4>
                                <p className="text-sm opacity-70">Lumina Beauty House, Durbar Marg<br />Kathmandu, Nepal</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Inquiries</h4>
                                <p className="text-sm opacity-70">anukarki1012@gmail.com<br />+977-98XXXXXXXX</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 bg-accent/10 p-12 border border-accent">
                        <form
                            action="mailto:anukarki1012@gmail.com"
                            method="post"
                            encType="text/plain"
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold">First Name</label>
                                    <input name="FirstName" type="text" required className="w-full bg-white border-b border-accent p-3 focus:outline-none focus:border-primary transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold">Last Name</label>
                                    <input name="LastName" type="text" required className="w-full bg-white border-b border-accent p-3 focus:outline-none focus:border-primary transition-colors" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold">Email</label>
                                <input name="Email" type="email" required className="w-full bg-white border-b border-accent p-3 focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Message</label>
                                <textarea name="Message" rows={4} required className="w-full bg-white border border-accent p-4 focus:outline-none focus:border-secondary transition-colors text-primary placeholder:text-primary/30 min-h-[150px]"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-primary text-on-primary py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary hover:text-on-secondary transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
