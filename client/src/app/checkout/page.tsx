"use client"
import { useState } from "react"
import { useStore } from "@/context/StoreContext"
import Link from "next/link"

export default function Checkout() {
    const { cart, clearCart } = useStore();
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("esewa");

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 500;
    const total = subtotal + shipping;

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate eSewa redirect and callback
        setTimeout(() => {
            setIsProcessing(false);
            setStep(3); // Success step
            clearCart();
        }, 3000);
    };

    if (step === 3) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center py-24">
                <div className="text-center space-y-8 animate-fade-in">
                    <div className="text-6xl mb-6">✨</div>
                    <h1 className="text-5xl font-serif text-primary">Payment Successful</h1>
                    <p className="text-primary/60 uppercase tracking-widest text-xs">Thank you for your ritual. Your order is being prepared.</p>
                    <Link
                        href="/shop"
                        className="inline-block bg-primary text-on-primary px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors mt-8"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background py-32">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Checkout Steps */}
                    <div className="flex-1 space-y-12">
                        <div className="flex items-center space-x-4 mb-12">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold tracking-widest border transition-all ${step >= 1 ? 'bg-primary text-white border-primary' : 'border-accent text-primary/30'}`}>1</div>
                            <div className="h-[1px] w-12 bg-accent"></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold tracking-widest border transition-all ${step >= 2 ? 'bg-primary text-white border-primary' : 'border-accent text-primary/30'}`}>2</div>
                        </div>

                        {step === 1 ? (
                            <section className="space-y-8 animate-fade-in">
                                <h2 className="text-3xl font-serif text-primary">Shipping Information</h2>
                                <div className="grid grid-cols-2 gap-6">
                                    <input placeholder="Full Name" className="col-span-2 bg-white border border-accent p-4 text-sm focus:outline-none focus:border-secondary text-primary" />
                                    <input placeholder="Phone Number" className="col-span-2 bg-white border border-accent p-4 text-sm focus:outline-none focus:border-secondary text-primary" />
                                    <input placeholder="City" className="bg-white border border-accent p-4 text-sm focus:outline-none focus:border-secondary text-primary" />
                                    <input placeholder="Address" className="bg-white border border-accent p-4 text-sm focus:outline-none focus:border-secondary text-primary" />
                                </div>
                                <button
                                    onClick={() => setStep(2)}
                                    className="w-full bg-primary text-on-primary py-5 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors"
                                >
                                    Continue to Payment
                                </button>
                            </section>
                        ) : (
                            <section className="space-y-8 animate-fade-in">
                                <h2 className="text-3xl font-serif text-primary">Payment Method</h2>
                                <div className="space-y-4">
                                    <div
                                        className={`p-6 border flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'esewa' ? 'border-secondary bg-secondary/5 shadow-md' : 'border-accent'}`}
                                        onClick={() => setPaymentMethod('esewa')}
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-[#60BB46] rounded flex items-center justify-center text-white font-bold text-xs">eSewa</div>
                                            <div>
                                                <p className="text-sm font-bold text-primary">Pay with eSewa</p>
                                                <p className="text-[10px] uppercase tracking-widest text-primary/40">Secure Wallet Transaction</p>
                                            </div>
                                        </div>
                                        <div className={`w-4 h-4 rounded-full border-2 ${paymentMethod === 'esewa' ? 'border-secondary bg-secondary' : 'border-accent'}`}></div>
                                    </div>
                                    <div
                                        className={`p-6 border flex items-center justify-between cursor-pointer transition-all opacity-50 grayscale`}
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-primary rounded flex items-center justify-center text-white font-bold text-xs italic">Other</div>
                                            <div>
                                                <p className="text-sm font-bold text-primary">Card / Bank (Maintenance)</p>
                                                <p className="text-[10px] uppercase tracking-widest text-primary/40">Coming Soon</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {isProcessing ? (
                                    <div className="text-center py-12 space-y-6">
                                        <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto"></div>
                                        <p className="text-[10px] uppercase tracking-widest font-bold text-secondary">Connecting to eSewa Secure Gateway...</p>
                                    </div>
                                ) : (
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => setStep(1)}
                                            className="px-8 border border-primary py-5 uppercase tracking-widest text-[10px] font-bold text-primary hover:bg-primary hover:text-white transition-all"
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handlePayment}
                                            className="flex-1 bg-primary text-on-primary py-5 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors"
                                        >
                                            Complete Payment (Rs. {total.toLocaleString()})
                                        </button>
                                    </div>
                                )}
                            </section>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-96 space-y-8">
                        <div className="bg-accent/5 p-8 border border-accent">
                            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-primary border-b border-accent pb-4">Order Summary</h3>
                            <div className="max-h-[300px] overflow-y-auto space-y-6 mb-8 pr-2">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-12 h-16 bg-accent/20 shrink-0">
                                            <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] uppercase tracking-widest font-bold text-primary line-clamp-1">{item.name}</h4>
                                            <p className="text-[10px] text-primary/40 uppercase tracking-widest">Qty: {item.quantity}</p>
                                            <p className="text-xs font-bold text-secondary">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-4 pt-4 border-t border-accent">
                                <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-primary/60">
                                    <span>Subtotal</span>
                                    <span>Rs. {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-primary/60">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}</span>
                                </div>
                                <div className="flex justify-between text-lg font-serif text-primary pt-4 border-t border-accent">
                                    <span>Total</span>
                                    <span className="text-secondary font-bold">Rs. {total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
