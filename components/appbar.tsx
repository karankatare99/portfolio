

export const Appbar = () => (
    <div className="flex justify-around items-center w-full pt-1.5 pb-8">
        <div className="flex gap-10 text-xs font-medium text-neutral-400">
            <div>Home</div>
            <div className="text-white">About</div>
            <div>Works</div>
            <div>Contact</div>
        </div>
        <button className="text-xs px-4 py-1.5 cursor-pointer rounded-xl bg-neutral-700">Let's talk</button>
    </div>
)