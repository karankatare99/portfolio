"use client"
import { motion } from "motion/react"

export const Profile = () => (
    <div className="p-2 rounded-2xl bg-linear-to-r from-neutral-800 via-neutral-900 to-neutral-950 perspective-distant transform-3d">
        <motion.img
        whileHover={{
                rotateX: 30,
                rotateZ: 10,
                boxShadow: "0px 20px 50px rgba(8,122,184,0.4)",
                y: -20
        }}
        whileTap={{
            y: 0
        }}
        style={{
            translateZ: 100
        }}
        transition={{
            duration: 0.3,
            ease: "easeInOut",
        }}
        className="rounded-2xl p-2" src="./pfp.jpg" alt="avatar" />
    </div>
)