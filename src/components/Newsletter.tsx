export default function Newsletter() {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10">
      <h3 className="text-xl font-bold mb-2">Join the inner circle.</h3>
      <p className="text-sm text-white/60 mb-6 font-light">
        Get thoughts on engineering, equity, and scaling systems delivered to your inbox.
      </p>
      
      {/* Substack Embed - Simplified for now, or link to external */}
      <div className="flex flex-col gap-3">
        <input 
            type="email" 
            placeholder="your@email.com" 
            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
            disabled // Placeholder
        />
        <a 
            href="https://substack.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white text-black font-bold py-3 rounded-lg text-center text-sm hover:bg-white/90 transition-colors"
        >
            Subscribe on Substack
        </a>
      </div>
      <p className="text-[10px] text-white/20 mt-4 text-center">
        No spam. Unsubscribe anytime.
      </p>
    </div>
  );
}
