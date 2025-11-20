

export const Skills = () => (
    <div className="flex flex-col gap-2 p-4 text-xs rounded-2xl bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950 shadow-md shadow-neutral-300/90 hover:shadow transition-shadow duration-500">
        <div className="flex justify-start gap-4">
            <div className="flex flex-col gap-2">
                <p>NodeJS</p>
                <p>JavaScript</p>
                <p>TypeScript</p>
                <p>React</p>
                <p>NextJS</p>
                <p>Middlewares</p>
                <p>MonoRepos & TurboRepos</p>
            </div>
            <div className="flex flex-col gap-2">
                <p>ORMs - Prisma</p>
                <p>Containerization - Docker</p>
                <p>Input Validation - Zod</p>
                <p>State Management - Zustand</p>
                <p>Serverless Backends</p>
                <p>Auth using External Libs</p>
                <p>OpenAPI Spec</p>
            </div>
        </div>
    </div>
)