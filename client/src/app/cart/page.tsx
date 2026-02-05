"use client"
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useStore();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 500;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-background py-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-serif text-primary mb-12 text-center">Your Shopping Bag</h1>

                <div className="max-w-4xl mx-auto">
                    {cart.length === 0 ? (
                        <div className="text-center py-20 bg-accent/5 border border-dashed border-accent">
                            <div className="text-4xl mb-6">👜</div>
                            <p className="text-primary/60 uppercase tracking-widest text-sm mb-8">Your bag is currently empty.</p>
                            <Link
                                href="/shop"
                                className="inline-block bg-primary text-on-primary px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            <div className="space-y-8">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex flex-col md:flex-row gap-8 border-b border-accent pb-8 items-center">
                                        <div className="w-24 h-32 bg-accent/20 overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-lg font-serif text-primary mb-1">{item.name}</h3>
                                            <p className="text-secondary font-bold">Rs. {item.price.toLocaleString()}</p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="flex border border-accent">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="px-3 py-1 border-r border-accent hover:bg-accent/10"
                                                >
                                                    -
                                                </button>
                                                <span className="px-4 py-1 flex items-center justify-center font-bold text-primary w-10">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="px-3 py-1 border-l border-accent hover:bg-accent/10"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 font-bold"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="text-right w-32">
                                            <p className="font-bold text-primary">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-accent/5 p-8 border border-accent max-w-sm ml-auto space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-primary/60 uppercase tracking-widest">Subtotal</span>
                                    <span className="text-primary font-bold">Rs. {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-primary/60 uppercase tracking-widest">Shipping</span>
                                    <span className="text-primary font-bold">{shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}</span>
                                </div>
                                <div className="border-t border-accent pt-4 flex justify-between">
                                    <span className="text-primary font-bold uppercase tracking-widest">Total</span>
                                    <span className="text-2xl font-serif text-secondary">Rs. {total.toLocaleString()}</span>
                                </div>
                                <Link
                                    href="/checkout"
                                    className="w-full bg-primary text-on-primary py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors mt-4 text-center block"
                                >
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
