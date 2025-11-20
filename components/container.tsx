import { Appbar } from "./appbar";
import { Credits } from "./credits";
import { Profile } from "./profile";
import { Skills } from "./skills";
import { Socials } from "./socials";
import { Summary } from "./summary";
import { Work } from "./work2gather";


export const Container = () => (
    <div className="max-w-3xl h-full bg-neutral-900 mx-auto pb-8">
        <Appbar />
        <div className="grid grid-cols-4 gap-2 px-16">
            <div className="col-span-1">
                <Profile />
            </div>
            <div className="col-span-3">
                <Summary />
            </div>
            <h1 className="text-4xl font-bold">TechStack</h1>
            <div className="col-span-4 mb-5">
                <Skills />
            </div>
            <div className="col-span-1">
                <Socials />
            </div>
            <div className="col-span-2">
                <Work />
            </div>
            <div className="col-span-1">
                <Credits />
            </div>
        </div>
    </div>
)