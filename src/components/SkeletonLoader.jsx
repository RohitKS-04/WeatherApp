import { motion } from 'framer-motion';

export default function SkeletonLoader({ className }) {
    return (
        <motion.div
            className={`bg-white/20 rounded-xl ${className}`}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}
