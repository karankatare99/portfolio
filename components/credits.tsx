

export const Credits = () => (
    <div className="flex items-center justify-around cursor-pointer text-xs rounded-2xl px-4 pt-9 pb-4 bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950 shadow-md shadow-neutral-300/90 hover:shadow transition-shadow duration-500">
        <div className="flex flex-col gap-2">
            <p className="text-neutral-500">More about me</p>
            <p>Credentials</p>
        </div>
        <img className="size-4" src="./arrow.svg" alt="arrow" />
    </div>
)