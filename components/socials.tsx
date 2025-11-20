import Link from "next/link"


export const Socials = () => (
    <div className="flex rounded-2xl p-4 bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950 shadow-md shadow-neutral-300/90 hover:shadow transition-shadow duration-500">
        <Link href={"https://x.com/XkaranMe"}>
            <div className="flex gap-2 p-2">
                <div className="flex justify-center cursor-pointer items-center rounded-full size-12 bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950">
                    <img className="size-4" src="./twitter.svg" alt="twitter" />
                </div>
            </div>
        </Link>
        <Link href={"https://github.com/karankatare99"}>
            <div className="flex gap-2 p-2">
                <div className="flex justify-center cursor-pointer items-center rounded-full size-12 bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950">
                    <img className="size-4" src="./github.svg" alt="github" />
                </div>
            </div>
        </Link>
    </div>
)